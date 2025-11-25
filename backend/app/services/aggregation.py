from datetime import datetime, timedelta
from typing import Dict, Any, List
from collections import defaultdict
import logging

from app.db.firestore import get_db, COLLECTIONS
from app.db.models import DailyMetrics
from google.cloud.firestore import FieldFilter

logger = logging.getLogger(__name__)


class DataAggregationService:
    """Service for aggregating analytics data into daily metrics."""

    def __init__(self, project_id: str):
        self.project_id = project_id
        self.db = get_db()

    async def aggregate_daily_metrics(self, date: str) -> DailyMetrics:
        """
        Aggregate metrics for a specific day.

        Args:
            date: Date in YYYY-MM-DD format

        Returns:
            DailyMetrics object with aggregated data
        """
        logger.info(f"Aggregating metrics for {date}")

        start_datetime = datetime.strptime(date, "%Y-%m-%d")
        end_datetime = start_datetime + timedelta(days=1)

        # Get all sessions for the day
        sessions_query = (
            self.db.collection(COLLECTIONS["sessions"])
            .where(filter=FieldFilter("project_id", "==", self.project_id))
            .where(filter=FieldFilter("start_time", ">=", start_datetime))
            .where(filter=FieldFilter("start_time", "<", end_datetime))
        )

        sessions = list(sessions_query.stream())
        sessions_data = [doc.to_dict() for doc in sessions]

        # Get all events for the day
        events_query = (
            self.db.collection(COLLECTIONS["events"])
            .where(filter=FieldFilter("project_id", "==", self.project_id))
            .where(filter=FieldFilter("timestamp", ">=", start_datetime))
            .where(filter=FieldFilter("timestamp", "<", end_datetime))
        )

        events = list(events_query.stream())
        events_data = [doc.to_dict() for doc in events]

        # Calculate metrics
        metrics = self._calculate_metrics(sessions_data, events_data)

        # Create DailyMetrics object
        daily_metrics = DailyMetrics(
            date=date,
            project_id=self.project_id,
            **metrics,
        )

        # Save to Firestore
        doc_id = f"{self.project_id}_{date}"
        self.db.collection(COLLECTIONS["daily_metrics"]).document(doc_id).set(
            daily_metrics.model_dump()
        )

        logger.info(f"Aggregated metrics saved for {date}: DAU={metrics['dau']}")

        return daily_metrics

    def _calculate_metrics(
        self, sessions: List[Dict], events: List[Dict]
    ) -> Dict[str, Any]:
        """Calculate metrics from sessions and events data."""
        # Unique users
        unique_users = set()
        new_users = set()
        returning_users = set()

        # Session metrics
        total_duration = 0
        bounce_count = 0
        page_views = 0

        # Device breakdown
        device_counts = defaultdict(int)

        # Event metrics
        unique_event_names = set()

        # Process sessions
        for session in sessions:
            user_id = session.get("user_id")
            if user_id:
                unique_users.add(user_id)

                # Check if new user (simplified - would check registration date)
                if len(sessions) == 1:
                    new_users.add(user_id)
                else:
                    returning_users.add(user_id)

            # Duration
            duration = session.get("duration_seconds", 0)
            total_duration += duration

            # Bounce
            if session.get("is_bounce", False):
                bounce_count += 1

            # Page views
            page_views += session.get("page_views", 1)

            # Device
            device = session.get("device_type", "desktop")
            device_counts[device] += 1

        # Process events
        for event in events:
            unique_event_names.add(event.get("name", "unknown"))

        # Calculate aggregates
        total_sessions = len(sessions)
        dau = len(unique_users)

        avg_session_duration = (
            total_duration / total_sessions if total_sessions > 0 else 0
        )

        bounce_rate = (
            (bounce_count / total_sessions * 100) if total_sessions > 0 else 0
        )

        pages_per_session = (
            page_views / total_sessions if total_sessions > 0 else 0
        )

        # Engagement score (0-100)
        # Based on: session duration, pages per session, events per session
        events_per_session = len(events) / total_sessions if total_sessions > 0 else 0

        engagement_score = min(
            100,
            (
                (min(avg_session_duration / 60, 10) * 3)  # Max 30 points for 10+ min
                + (min(pages_per_session, 10) * 3)  # Max 30 points for 10+ pages
                + (min(events_per_session, 20) * 2)  # Max 40 points for 20+ events
            ),
        )

        return {
            "dau": dau,
            "new_users": len(new_users),
            "returning_users": len(returning_users),
            "total_sessions": total_sessions,
            "avg_session_duration": round(avg_session_duration, 2),
            "bounce_rate": round(bounce_rate, 2),
            "total_events": len(events),
            "unique_events": len(unique_event_names),
            "pages_per_session": round(pages_per_session, 2),
            "engagement_score": round(engagement_score, 2),
            "desktop_users": device_counts.get("desktop", 0),
            "mobile_users": device_counts.get("mobile", 0),
            "tablet_users": device_counts.get("tablet", 0),
        }

    async def aggregate_date_range(self, start_date: str, end_date: str) -> int:
        """
        Aggregate metrics for a date range.

        Args:
            start_date: Start date in YYYY-MM-DD format
            end_date: End date in YYYY-MM-DD format

        Returns:
            Number of days processed
        """
        start = datetime.strptime(start_date, "%Y-%m-%d")
        end = datetime.strptime(end_date, "%Y-%m-%d")

        current = start
        count = 0

        while current <= end:
            date_str = current.strftime("%Y-%m-%d")
            try:
                await self.aggregate_daily_metrics(date_str)
                count += 1
            except Exception as e:
                logger.error(f"Failed to aggregate metrics for {date_str}: {e}")

            current += timedelta(days=1)

        return count

    async def backfill_metrics(self, days: int = 90) -> int:
        """
        Backfill daily metrics for the last N days.

        Args:
            days: Number of days to backfill

        Returns:
            Number of days processed
        """
        end_date = datetime.utcnow()
        start_date = end_date - timedelta(days=days)

        return await self.aggregate_date_range(
            start_date.strftime("%Y-%m-%d"),
            end_date.strftime("%Y-%m-%d"),
        )

    async def get_or_create_daily_metrics(self, date: str) -> DailyMetrics:
        """Get existing daily metrics or create if not exists."""
        doc_id = f"{self.project_id}_{date}"
        doc_ref = self.db.collection(COLLECTIONS["daily_metrics"]).document(doc_id)
        doc = doc_ref.get()

        if doc.exists:
            return DailyMetrics(**doc.to_dict())

        return await self.aggregate_daily_metrics(date)

    async def cleanup_old_data(self, retention_days: int = 365) -> Dict[str, int]:
        """
        Delete data older than retention period.

        Args:
            retention_days: Number of days to keep

        Returns:
            Dictionary with counts of deleted documents
        """
        cutoff_date = datetime.utcnow() - timedelta(days=retention_days)
        deleted = {"events": 0, "sessions": 0, "daily_metrics": 0}

        # Delete old events
        events_query = (
            self.db.collection(COLLECTIONS["events"])
            .where(filter=FieldFilter("project_id", "==", self.project_id))
            .where(filter=FieldFilter("timestamp", "<", cutoff_date))
        )

        events_batch = self.db.batch()
        for doc in events_query.limit(500).stream():
            events_batch.delete(doc.reference)
            deleted["events"] += 1

        if deleted["events"] > 0:
            events_batch.commit()

        # Delete old sessions
        sessions_query = (
            self.db.collection(COLLECTIONS["sessions"])
            .where(filter=FieldFilter("project_id", "==", self.project_id))
            .where(filter=FieldFilter("start_time", "<", cutoff_date))
        )

        sessions_batch = self.db.batch()
        for doc in sessions_query.limit(500).stream():
            sessions_batch.delete(doc.reference)
            deleted["sessions"] += 1

        if deleted["sessions"] > 0:
            sessions_batch.commit()

        logger.info(
            f"Cleaned up old data: {deleted['events']} events, {deleted['sessions']} sessions"
        )

        return deleted
