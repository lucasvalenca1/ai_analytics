from datetime import datetime, timedelta
from typing import List, Dict, Any, Optional
from google.cloud.firestore import FieldFilter
import logging

from app.db.firestore import get_db, COLLECTIONS
from app.db.models import (
    Event,
    EventCreate,
    Session,
    SessionCreate,
    DailyMetrics,
    DashboardMetrics,
    MetricsSummary,
)

logger = logging.getLogger(__name__)


class AnalyticsService:
    """Service for analytics data processing."""

    def __init__(self, project_id: str):
        self.project_id = project_id
        self.db = get_db()

    # Event operations
    async def create_event(self, event_data: EventCreate, session_id: str) -> str:
        """Create a new event."""
        event = Event(
            project_id=self.project_id,
            session_id=session_id,
            **event_data.model_dump(),
        )

        # Add to Firestore
        doc_ref = self.db.collection(COLLECTIONS["events"]).add(event.model_dump())
        event_id = doc_ref[1].id

        # Update session event count
        await self._increment_session_events(session_id)

        return event_id

    async def create_events_batch(
        self, events: List[EventCreate], session_id: str
    ) -> List[str]:
        """Create multiple events in batch."""
        event_ids = []
        batch = self.db.batch()

        for event_data in events:
            event = Event(
                project_id=self.project_id,
                session_id=session_id,
                **event_data.model_dump(),
            )
            doc_ref = self.db.collection(COLLECTIONS["events"]).document()
            batch.set(doc_ref, event.model_dump())
            event_ids.append(doc_ref.id)

        batch.commit()

        # Update session event count
        await self._update_session_events_count(session_id, len(events))

        return event_ids

    async def get_events(
        self,
        start_date: datetime,
        end_date: datetime,
        category: str = None,
        limit: int = 100,
    ) -> List[Dict[str, Any]]:
        """Get events within date range."""
        query = (
            self.db.collection(COLLECTIONS["events"])
            .where(filter=FieldFilter("project_id", "==", self.project_id))
            .where(filter=FieldFilter("timestamp", ">=", start_date))
            .where(filter=FieldFilter("timestamp", "<=", end_date))
        )

        if category:
            query = query.where(filter=FieldFilter("category", "==", category))

        query = query.order_by("timestamp", direction="DESCENDING").limit(limit)

        docs = query.stream()
        return [{"id": doc.id, **doc.to_dict()} for doc in docs]

    async def get_event_counts(
        self, start_date: datetime, end_date: datetime
    ) -> Dict[str, int]:
        """Get event counts by name."""
        events = await self.get_events(start_date, end_date, limit=10000)

        counts = {}
        for event in events:
            name = event.get("name", "unknown")
            counts[name] = counts.get(name, 0) + 1

        return counts

    # Session operations
    async def create_session(self, session_data: SessionCreate) -> str:
        """Create a new session."""
        session = Session(
            project_id=self.project_id,
            start_time=datetime.utcnow(),
            **session_data.model_dump(),
        )

        doc_ref = self.db.collection(COLLECTIONS["sessions"]).add(session.model_dump())
        return doc_ref[1].id

    async def end_session(self, session_id: str, exit_page: str = None):
        """End a session and calculate duration."""
        doc_ref = self.db.collection(COLLECTIONS["sessions"]).document(session_id)
        doc = doc_ref.get()

        if doc.exists:
            session_data = doc.to_dict()
            start_time = session_data.get("start_time")
            end_time = datetime.utcnow()

            duration = 0
            if start_time:
                if isinstance(start_time, datetime):
                    duration = int((end_time - start_time).total_seconds())
                else:
                    duration = int(
                        (end_time - start_time.to_datetime()).total_seconds()
                    )

            update_data = {
                "end_time": end_time,
                "duration_seconds": duration,
                "is_bounce": session_data.get("page_views", 0) <= 1,
                "updated_at": datetime.utcnow(),
            }

            if exit_page:
                update_data["exit_page"] = exit_page

            doc_ref.update(update_data)

    async def _increment_session_events(self, session_id: str):
        """Increment session event count."""
        doc_ref = self.db.collection(COLLECTIONS["sessions"]).document(session_id)
        doc_ref.update({"events_count": firestore.Increment(1)})

    async def _update_session_events_count(self, session_id: str, count: int):
        """Update session events count."""
        from google.cloud.firestore import Increment

        doc_ref = self.db.collection(COLLECTIONS["sessions"]).document(session_id)
        doc_ref.update({"events_count": Increment(count)})

    # Metrics operations
    async def get_dashboard_metrics(self, days: int = 30) -> DashboardMetrics:
        """Get dashboard metrics with comparisons."""
        end_date = datetime.utcnow()
        start_date = end_date - timedelta(days=days)
        prev_start = start_date - timedelta(days=days)
        prev_end = start_date

        # Get current period metrics
        current_metrics = await self._calculate_period_metrics(start_date, end_date)
        # Get previous period metrics
        prev_metrics = await self._calculate_period_metrics(prev_start, prev_end)

        def calculate_change(current, previous):
            if previous == 0:
                return 0 if current == 0 else 100
            return round(((current - previous) / previous) * 100, 1)

        return DashboardMetrics(
            dau=MetricsSummary(
                value=current_metrics.get("dau", 0),
                change=calculate_change(
                    current_metrics.get("dau", 0), prev_metrics.get("dau", 0)
                ),
                trend="up"
                if current_metrics.get("dau", 0) >= prev_metrics.get("dau", 0)
                else "down",
            ),
            mau=MetricsSummary(
                value=current_metrics.get("mau", 0),
                change=calculate_change(
                    current_metrics.get("mau", 0), prev_metrics.get("mau", 0)
                ),
                trend="up"
                if current_metrics.get("mau", 0) >= prev_metrics.get("mau", 0)
                else "down",
            ),
            churn=MetricsSummary(
                value=current_metrics.get("churn", 0),
                change=calculate_change(
                    current_metrics.get("churn", 0), prev_metrics.get("churn", 0)
                ),
                trend="up"
                if current_metrics.get("churn", 0) <= prev_metrics.get("churn", 0)
                else "down",
            ),
            engagement=MetricsSummary(
                value=current_metrics.get("engagement", 0),
                change=calculate_change(
                    current_metrics.get("engagement", 0),
                    prev_metrics.get("engagement", 0),
                ),
                trend="up"
                if current_metrics.get("engagement", 0)
                >= prev_metrics.get("engagement", 0)
                else "down",
            ),
        )

    async def _calculate_period_metrics(
        self, start_date: datetime, end_date: datetime
    ) -> Dict[str, float]:
        """Calculate metrics for a period."""
        # Get sessions in period
        sessions = (
            self.db.collection(COLLECTIONS["sessions"])
            .where(filter=FieldFilter("project_id", "==", self.project_id))
            .where(filter=FieldFilter("start_time", ">=", start_date))
            .where(filter=FieldFilter("start_time", "<=", end_date))
            .stream()
        )

        sessions_list = [doc.to_dict() for doc in sessions]

        # Calculate metrics
        unique_users = set()
        total_duration = 0
        bounce_count = 0
        total_events = 0

        for session in sessions_list:
            user_id = session.get("user_id")
            if user_id:
                unique_users.add(user_id)

            total_duration += session.get("duration_seconds", 0)
            if session.get("is_bounce", False):
                bounce_count += 1
            total_events += session.get("events_count", 0)

        total_sessions = len(sessions_list)

        return {
            "dau": len(unique_users),
            "mau": len(unique_users),  # Simplified for now
            "churn": round((bounce_count / total_sessions * 100) if total_sessions > 0 else 0, 1),
            "engagement": round(
                (total_events / total_sessions) if total_sessions > 0 else 0, 1
            ),
            "avg_session_duration": round(
                (total_duration / total_sessions) if total_sessions > 0 else 0, 1
            ),
            "total_sessions": total_sessions,
            "total_events": total_events,
        }

    async def get_time_series_data(
        self, metric: str, days: int = 90
    ) -> List[Dict[str, Any]]:
        """Get time series data for a specific metric."""
        end_date = datetime.utcnow()
        start_date = end_date - timedelta(days=days)

        # Query daily metrics
        docs = (
            self.db.collection(COLLECTIONS["daily_metrics"])
            .where(filter=FieldFilter("project_id", "==", self.project_id))
            .where(filter=FieldFilter("date", ">=", start_date.strftime("%Y-%m-%d")))
            .where(filter=FieldFilter("date", "<=", end_date.strftime("%Y-%m-%d")))
            .order_by("date")
            .stream()
        )

        result = []
        for doc in docs:
            data = doc.to_dict()
            result.append({
                "date": data.get("date"),
                "value": data.get(metric, 0),
                "label": datetime.strptime(data.get("date"), "%Y-%m-%d").strftime(
                    "%b %d"
                ),
            })

        return result

    async def get_device_breakdown(self) -> List[Dict[str, Any]]:
        """Get device breakdown for the project."""
        end_date = datetime.utcnow()
        start_date = end_date - timedelta(days=30)

        sessions = (
            self.db.collection(COLLECTIONS["sessions"])
            .where(filter=FieldFilter("project_id", "==", self.project_id))
            .where(filter=FieldFilter("start_time", ">=", start_date))
            .stream()
        )

        device_counts = {"desktop": 0, "mobile": 0, "tablet": 0}
        total = 0

        for doc in sessions:
            session = doc.to_dict()
            device = session.get("device_type", "desktop")
            if device in device_counts:
                device_counts[device] += 1
            total += 1

        result = []
        for device, count in device_counts.items():
            percentage = round((count / total * 100) if total > 0 else 0, 1)
            result.append({
                "name": device.capitalize(),
                "value": count,
                "percentage": percentage,
            })

        return result

    async def get_feature_usage(self) -> List[Dict[str, Any]]:
        """Get feature usage statistics."""
        end_date = datetime.utcnow()
        start_date = end_date - timedelta(days=30)

        events = await self.get_events(start_date, end_date, limit=10000)

        # Group by feature/page
        feature_counts = {}
        feature_users = {}

        for event in events:
            feature = event.get("page_title") or event.get("name", "Unknown")
            user_id = event.get("user_id", "anonymous")

            if feature not in feature_counts:
                feature_counts[feature] = 0
                feature_users[feature] = set()

            feature_counts[feature] += 1
            feature_users[feature].add(user_id)

        # Calculate results
        total_users = len(
            set(u for users in feature_users.values() for u in users)
        )

        result = []
        for feature, count in sorted(
            feature_counts.items(), key=lambda x: x[1], reverse=True
        )[:10]:
            users = len(feature_users[feature])
            percentage = round((users / total_users * 100) if total_users > 0 else 0)
            result.append({
                "name": feature,
                "users": users,
                "percentage": percentage,
            })

        return result
