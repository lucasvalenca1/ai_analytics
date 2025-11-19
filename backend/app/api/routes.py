from fastapi import APIRouter

from app.api.endpoints import analytics, events, users, insights

api_router = APIRouter()

# Include endpoint routers
api_router.include_router(
    analytics.router,
    prefix="/analytics",
    tags=["Analytics"],
)

api_router.include_router(
    events.router,
    prefix="/events",
    tags=["Events"],
)

api_router.include_router(
    users.router,
    prefix="/users",
    tags=["Users"],
)

api_router.include_router(
    insights.router,
    prefix="/insights",
    tags=["AI Insights"],
)
