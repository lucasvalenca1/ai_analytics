"""
Scheduled background jobs for data processing.

These functions should be deployed as Cloud Functions with scheduled triggers.
"""

import functions_framework
from datetime import datetime, timedelta
import logging

from app.db.firestore import initialize_firebase, get_db, COLLECTIONS
from app.services.aggregation import DataAggregationService
from app.config import settings

logger = logging.getLogger(__name__)


@functions_framework.cloud_event
def aggregate_daily_metrics(cloud_event):
    """
    Scheduled function to aggregate daily metrics.

    Schedule: Daily at 1:00 AM UTC
    Trigger: Cloud Scheduler

    Example cron: 0 1 * * *
    """
    initialize_firebase()

    try:
        # Get yesterday's date
        yesterday = (datetime.utcnow() - timedelta(days=1)).strftime("%Y-%m-%d")

        # Get all unique project IDs
        db = get_db()
        sessions = db.collection(COLLECTIONS["sessions"]).limit(1000).stream()

        project_ids = set()
        for doc in sessions:
            data = doc.to_dict()
            project_id = data.get("project_id")
            if project_id:
                project_ids.add(project_id)

        # Aggregate metrics for each project
        for project_id in project_ids:
            try:
                service = DataAggregationService(project_id=project_id)
                metrics = await service.aggregate_daily_metrics(yesterday)
                logger.info(
                    f"Aggregated metrics for {project_id} on {yesterday}: DAU={metrics.dau}"
                )
            except Exception as e:
                logger.error(
                    f"Failed to aggregate metrics for {project_id}: {e}"
                )

        return {"status": "success", "projects": len(project_ids), "date": yesterday}

    except Exception as e:
        logger.error(f"Daily aggregation failed: {e}")
        return {"status": "error", "message": str(e)}


@functions_framework.cloud_event
def cleanup_old_data(cloud_event):
    """
    Scheduled function to clean up old data.

    Schedule: Weekly on Sunday at 2:00 AM UTC
    Trigger: Cloud Scheduler

    Example cron: 0 2 * * 0
    """
    initialize_firebase()

    try:
        db = get_db()
        sessions = db.collection(COLLECTIONS["sessions"]).limit(1000).stream()

        project_ids = set()
        for doc in sessions:
            data = doc.to_dict()
            project_id = data.get("project_id")
            if project_id:
                project_ids.add(project_id)

        total_deleted = {"events": 0, "sessions": 0}

        for project_id in project_ids:
            try:
                service = DataAggregationService(project_id=project_id)
                deleted = await service.cleanup_old_data(
                    retention_days=settings.DATA_RETENTION_DAYS
                )

                total_deleted["events"] += deleted["events"]
                total_deleted["sessions"] += deleted["sessions"]

                logger.info(f"Cleaned up data for {project_id}: {deleted}")
            except Exception as e:
                logger.error(f"Failed to cleanup data for {project_id}: {e}")

        return {
            "status": "success",
            "projects": len(project_ids),
            "deleted": total_deleted,
        }

    except Exception as e:
        logger.error(f"Data cleanup failed: {e}")
        return {"status": "error", "message": str(e)}


@functions_framework.cloud_event
def backfill_missing_metrics(cloud_event):
    """
    Scheduled function to backfill any missing daily metrics.

    Schedule: Daily at 3:00 AM UTC
    Trigger: Cloud Scheduler

    Example cron: 0 3 * * *
    """
    initialize_firebase()

    try:
        # Check last 7 days for missing metrics
        db = get_db()

        project_ids = set()
        sessions = db.collection(COLLECTIONS["sessions"]).limit(1000).stream()

        for doc in sessions:
            data = doc.to_dict()
            project_id = data.get("project_id")
            if project_id:
                project_ids.add(project_id)

        backfilled = 0

        for project_id in project_ids:
            try:
                service = DataAggregationService(project_id=project_id)

                # Check last 7 days
                for days_ago in range(1, 8):
                    date = (datetime.utcnow() - timedelta(days=days_ago)).strftime(
                        "%Y-%m-%d"
                    )
                    doc_id = f"{project_id}_{date}"

                    doc = (
                        db.collection(COLLECTIONS["daily_metrics"])
                        .document(doc_id)
                        .get()
                    )

                    if not doc.exists:
                        await service.aggregate_daily_metrics(date)
                        backfilled += 1
                        logger.info(f"Backfilled metrics for {project_id} on {date}")

            except Exception as e:
                logger.error(f"Failed to backfill for {project_id}: {e}")

        return {
            "status": "success",
            "projects": len(project_ids),
            "backfilled": backfilled,
        }

    except Exception as e:
        logger.error(f"Backfill failed: {e}")
        return {"status": "error", "message": str(e)}


# Manual trigger for backfilling historical data
@functions_framework.http
def manual_backfill(request):
    """
    Manually trigger backfill for a date range.

    POST /manual_backfill
    Body: {
        "project_id": "user_id",
        "start_date": "2024-01-01",
        "end_date": "2024-01-31"
    }
    """
    initialize_firebase()

    try:
        request_json = request.get_json()

        project_id = request_json.get("project_id")
        start_date = request_json.get("start_date")
        end_date = request_json.get("end_date")

        if not all([project_id, start_date, end_date]):
            return {"error": "Missing required parameters"}, 400

        service = DataAggregationService(project_id=project_id)
        count = await service.aggregate_date_range(start_date, end_date)

        return {
            "status": "success",
            "project_id": project_id,
            "days_processed": count,
            "start_date": start_date,
            "end_date": end_date,
        }

    except Exception as e:
        logger.error(f"Manual backfill failed: {e}")
        return {"status": "error", "message": str(e)}, 500
