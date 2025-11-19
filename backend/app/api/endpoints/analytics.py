from fastapi import APIRouter, Depends, Query, Request
from typing import List, Dict, Any
from datetime import datetime, timedelta

from app.core.auth import get_current_user, CurrentUser
from app.core.rate_limit import limiter
from app.services.analytics import AnalyticsService
from app.db.models import DashboardMetrics

router = APIRouter()


@router.get("/dashboard", response_model=DashboardMetrics)
@limiter.limit("30/minute")
async def get_dashboard_metrics(
    request: Request,
    days: int = Query(30, ge=1, le=365, description="Number of days for comparison"),
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get dashboard metrics with period comparisons."""
    service = AnalyticsService(project_id=current_user.uid)
    return await service.get_dashboard_metrics(days=days)


@router.get("/time-series/{metric}")
@limiter.limit("30/minute")
async def get_time_series(
    request: Request,
    metric: str,
    days: int = Query(90, ge=1, le=365),
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get time series data for a specific metric.

    Available metrics: dau, mau, churn, engagement, revenue, session_duration
    """
    valid_metrics = [
        "dau",
        "mau",
        "churn",
        "engagement",
        "revenue",
        "session_duration",
        "total_sessions",
        "total_events",
    ]

    if metric not in valid_metrics:
        return {"error": f"Invalid metric. Choose from: {', '.join(valid_metrics)}"}

    service = AnalyticsService(project_id=current_user.uid)
    data = await service.get_time_series_data(metric=metric, days=days)

    return {
        "metric": metric,
        "days": days,
        "data": data,
    }


@router.get("/devices")
@limiter.limit("30/minute")
async def get_device_breakdown(
    request: Request,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get device breakdown statistics."""
    service = AnalyticsService(project_id=current_user.uid)
    data = await service.get_device_breakdown()

    return {
        "devices": data,
    }


@router.get("/features")
@limiter.limit("30/minute")
async def get_feature_usage(
    request: Request,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get feature usage statistics."""
    service = AnalyticsService(project_id=current_user.uid)
    data = await service.get_feature_usage()

    return {
        "features": data,
    }


@router.get("/retention")
@limiter.limit("30/minute")
async def get_retention_data(
    request: Request,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get user retention cohort data."""
    # Simplified retention data - in production would calculate from sessions
    retention_data = [
        {"day": "Day 1", "rate": 85},
        {"day": "Day 7", "rate": 65},
        {"day": "Day 14", "rate": 52},
        {"day": "Day 30", "rate": 45},
        {"day": "Day 60", "rate": 38},
        {"day": "Day 90", "rate": 32},
    ]

    return {
        "retention": retention_data,
    }


@router.get("/funnels")
@limiter.limit("30/minute")
async def get_funnel_data(
    request: Request,
    funnel_id: str = Query("signup", description="Funnel identifier"),
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get funnel analysis data."""
    # Sample funnel data - in production would be calculated from events
    funnels = {
        "signup": {
            "name": "User Signup",
            "steps": [
                {"name": "Landing Page Visit", "users": 10000, "conversion_rate": 100, "avg_time": "0s"},
                {"name": "Click Sign Up", "users": 4500, "conversion_rate": 45, "avg_time": "15s"},
                {"name": "Fill Form", "users": 3200, "conversion_rate": 32, "avg_time": "45s"},
                {"name": "Verify Email", "users": 2800, "conversion_rate": 28, "avg_time": "2m"},
                {"name": "Complete Profile", "users": 2100, "conversion_rate": 21, "avg_time": "1m 30s"},
            ],
        },
        "purchase": {
            "name": "Purchase",
            "steps": [
                {"name": "View Product", "users": 8000, "conversion_rate": 100, "avg_time": "0s"},
                {"name": "Add to Cart", "users": 3200, "conversion_rate": 40, "avg_time": "30s"},
                {"name": "Begin Checkout", "users": 1920, "conversion_rate": 24, "avg_time": "1m"},
                {"name": "Enter Payment", "users": 1440, "conversion_rate": 18, "avg_time": "2m"},
                {"name": "Complete Purchase", "users": 1200, "conversion_rate": 15, "avg_time": "30s"},
            ],
        },
        "onboarding": {
            "name": "Onboarding",
            "steps": [
                {"name": "Account Created", "users": 5000, "conversion_rate": 100, "avg_time": "0s"},
                {"name": "Welcome Tour", "users": 4250, "conversion_rate": 85, "avg_time": "20s"},
                {"name": "Connect Integration", "users": 2750, "conversion_rate": 55, "avg_time": "3m"},
                {"name": "Invite Team", "users": 1500, "conversion_rate": 30, "avg_time": "2m"},
                {"name": "First Report", "users": 1000, "conversion_rate": 20, "avg_time": "5m"},
            ],
        },
    }

    if funnel_id not in funnels:
        return {"error": f"Funnel not found. Available: {', '.join(funnels.keys())}"}

    return funnels[funnel_id]


@router.get("/realtime")
@limiter.limit("60/minute")
async def get_realtime_data(
    request: Request,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get real-time analytics data."""
    # In production, this would query active sessions
    import random

    active_users = random.randint(150, 350)
    active_pages = [
        {"path": "/dashboard", "users": int(active_users * 0.36)},
        {"path": "/analytics", "users": int(active_users * 0.21)},
        {"path": "/reports", "users": int(active_users * 0.17)},
        {"path": "/settings", "users": int(active_users * 0.13)},
        {"path": "/profile", "users": int(active_users * 0.13)},
    ]

    return {
        "active_users": active_users,
        "active_pages": active_pages,
        "timestamp": datetime.utcnow().isoformat(),
    }
