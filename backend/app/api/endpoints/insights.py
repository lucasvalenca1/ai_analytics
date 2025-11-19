from fastapi import APIRouter, Depends, Request
from typing import List

from app.core.auth import get_current_user, CurrentUser
from app.core.rate_limit import limiter
from app.services.analytics import AnalyticsService
from app.services.ai_insights import AIInsightsService
from app.db.models import AIInsight

router = APIRouter()


@router.get("/dashboard", response_model=List[AIInsight])
@limiter.limit("10/minute")
async def get_dashboard_insights(
    request: Request,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get AI-generated insights for the dashboard.

    Uses Google Gemini to analyze metrics and provide recommendations.
    """
    # Get current metrics
    analytics_service = AnalyticsService(project_id=current_user.uid)
    metrics = await analytics_service.get_dashboard_metrics(days=30)

    # Convert to dict for AI service
    metrics_dict = {
        "dau": {
            "value": metrics.dau.value,
            "change": metrics.dau.change,
            "trend": metrics.dau.trend,
        },
        "mau": {
            "value": metrics.mau.value,
            "change": metrics.mau.change,
            "trend": metrics.mau.trend,
        },
        "churn": {
            "value": metrics.churn.value,
            "change": metrics.churn.change,
            "trend": metrics.churn.trend,
        },
        "engagement": {
            "value": metrics.engagement.value,
            "change": metrics.engagement.change,
            "trend": metrics.engagement.trend,
        },
    }

    # Generate insights
    ai_service = AIInsightsService()
    insights = await ai_service.generate_insights(metrics_dict)

    return insights


@router.get("/funnel/{funnel_id}", response_model=List[AIInsight])
@limiter.limit("10/minute")
async def get_funnel_insights(
    request: Request,
    funnel_id: str,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get AI-generated insights for a specific funnel."""
    # Get funnel data (simplified - would come from service)
    funnels = {
        "signup": {
            "name": "User Signup",
            "steps": [
                {"name": "Landing Page", "users": 10000, "conversion_rate": 100},
                {"name": "Click Sign Up", "users": 4500, "conversion_rate": 45},
                {"name": "Fill Form", "users": 3200, "conversion_rate": 32},
                {"name": "Verify Email", "users": 2800, "conversion_rate": 28},
                {"name": "Complete", "users": 2100, "conversion_rate": 21},
            ],
        },
        "purchase": {
            "name": "Purchase",
            "steps": [
                {"name": "View Product", "users": 8000, "conversion_rate": 100},
                {"name": "Add to Cart", "users": 3200, "conversion_rate": 40},
                {"name": "Checkout", "users": 1920, "conversion_rate": 24},
                {"name": "Payment", "users": 1440, "conversion_rate": 18},
                {"name": "Complete", "users": 1200, "conversion_rate": 15},
            ],
        },
    }

    funnel_data = funnels.get(funnel_id, funnels["signup"])

    ai_service = AIInsightsService()
    insights = await ai_service.generate_funnel_insights(funnel_data)

    return insights


@router.post("/custom")
@limiter.limit("5/minute")
async def generate_custom_insights(
    request: Request,
    data: dict,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Generate custom AI insights from provided data.

    Allows users to get insights on specific data they provide.
    """
    ai_service = AIInsightsService()

    # Use provided metrics or defaults
    metrics = data.get("metrics", {})

    insights = await ai_service.generate_insights(metrics)

    return {
        "insights": insights,
        "generated_at": data.get("timestamp"),
    }
