from fastapi import APIRouter, Depends, Query, Request, HTTPException
from typing import List, Optional
from datetime import datetime, timedelta

from app.core.auth import get_current_user, get_optional_user, CurrentUser
from app.core.rate_limit import limiter
from app.services.analytics import AnalyticsService
from app.db.models import EventCreate, EventBatch

router = APIRouter()


@router.post("/")
@limiter.limit("100/minute")
async def create_event(
    request: Request,
    event: EventCreate,
    session_id: str = Query(..., description="Session ID for the event"),
    current_user: CurrentUser = Depends(get_optional_user),
):
    """Create a single event.

    This endpoint can be called from the tracking SDK.
    Authentication is optional for public tracking.
    """
    # Get project ID from user or use default
    project_id = current_user.uid if current_user else "default"

    service = AnalyticsService(project_id=project_id)
    event_id = await service.create_event(event, session_id)

    return {
        "success": True,
        "event_id": event_id,
    }


@router.post("/batch")
@limiter.limit("30/minute")
async def create_events_batch(
    request: Request,
    batch: EventBatch,
    session_id: str = Query(..., description="Session ID for the events"),
    current_user: CurrentUser = Depends(get_optional_user),
):
    """Create multiple events in batch.

    More efficient for sending multiple events at once.
    """
    if len(batch.events) > 100:
        raise HTTPException(
            status_code=400,
            detail="Maximum 100 events per batch",
        )

    project_id = current_user.uid if current_user else "default"

    service = AnalyticsService(project_id=project_id)
    event_ids = await service.create_events_batch(batch.events, session_id)

    return {
        "success": True,
        "event_ids": event_ids,
        "count": len(event_ids),
    }


@router.get("/")
@limiter.limit("30/minute")
async def get_events(
    request: Request,
    start_date: Optional[datetime] = Query(None, description="Start date filter"),
    end_date: Optional[datetime] = Query(None, description="End date filter"),
    category: Optional[str] = Query(None, description="Event category filter"),
    limit: int = Query(100, ge=1, le=1000, description="Maximum events to return"),
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get events with filters."""
    if not start_date:
        start_date = datetime.utcnow() - timedelta(days=7)
    if not end_date:
        end_date = datetime.utcnow()

    service = AnalyticsService(project_id=current_user.uid)
    events = await service.get_events(
        start_date=start_date,
        end_date=end_date,
        category=category,
        limit=limit,
    )

    return {
        "events": events,
        "count": len(events),
        "start_date": start_date.isoformat(),
        "end_date": end_date.isoformat(),
    }


@router.get("/counts")
@limiter.limit("30/minute")
async def get_event_counts(
    request: Request,
    start_date: Optional[datetime] = Query(None),
    end_date: Optional[datetime] = Query(None),
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get event counts grouped by event name."""
    if not start_date:
        start_date = datetime.utcnow() - timedelta(days=30)
    if not end_date:
        end_date = datetime.utcnow()

    service = AnalyticsService(project_id=current_user.uid)
    counts = await service.get_event_counts(start_date, end_date)

    # Format as list for frontend
    event_list = []
    for name, count in sorted(counts.items(), key=lambda x: x[1], reverse=True):
        event_list.append({
            "name": name,
            "count": count,
            "category": "custom",  # Would be stored with event
            "unique_users": int(count * 0.7),  # Simplified
            "last_24h": int(count / 30),
            "trend": 5.0,  # Would be calculated
        })

    return {
        "events": event_list,
        "total": sum(counts.values()),
    }


@router.post("/session/start")
@limiter.limit("100/minute")
async def start_session(
    request: Request,
    device_type: Optional[str] = None,
    browser: Optional[str] = None,
    os: Optional[str] = None,
    country: Optional[str] = None,
    entry_page: Optional[str] = None,
    current_user: CurrentUser = Depends(get_optional_user),
):
    """Start a new analytics session.

    Returns a session ID to be used for subsequent events.
    """
    from app.db.models import SessionCreate

    project_id = current_user.uid if current_user else "default"

    session_data = SessionCreate(
        user_id=current_user.uid if current_user else None,
        device_type=device_type,
        browser=browser,
        os=os,
        country=country,
        entry_page=entry_page,
    )

    service = AnalyticsService(project_id=project_id)
    session_id = await service.create_session(session_data)

    return {
        "session_id": session_id,
    }


@router.post("/session/end")
@limiter.limit("100/minute")
async def end_session(
    request: Request,
    session_id: str = Query(..., description="Session ID to end"),
    exit_page: Optional[str] = None,
    current_user: CurrentUser = Depends(get_optional_user),
):
    """End an analytics session.

    Calculates session duration and other metrics.
    """
    project_id = current_user.uid if current_user else "default"

    service = AnalyticsService(project_id=project_id)
    await service.end_session(session_id, exit_page)

    return {
        "success": True,
        "session_id": session_id,
    }
