from fastapi import APIRouter, Depends, Request
from datetime import datetime

from app.core.auth import get_current_user, CurrentUser
from app.core.rate_limit import limiter
from app.db.firestore import get_db, COLLECTIONS

router = APIRouter()


@router.get("/me")
@limiter.limit("60/minute")
async def get_current_user_info(
    request: Request,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get current user information."""
    db = get_db()

    # Get user settings from Firestore
    user_doc = db.collection(COLLECTIONS["users"]).document(current_user.uid).get()

    user_data = {
        "uid": current_user.uid,
        "email": current_user.email,
        "name": current_user.name,
        "picture": current_user.picture,
        "settings": {},
    }

    if user_doc.exists:
        stored_data = user_doc.to_dict()
        user_data["settings"] = stored_data.get("settings", {})
        user_data["created_at"] = stored_data.get("created_at")

    return user_data


@router.put("/me/settings")
@limiter.limit("30/minute")
async def update_user_settings(
    request: Request,
    settings: dict,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Update user settings."""
    db = get_db()
    doc_ref = db.collection(COLLECTIONS["users"]).document(current_user.uid)

    doc_ref.set(
        {
            "email": current_user.email,
            "name": current_user.name,
            "settings": settings,
            "updated_at": datetime.utcnow(),
        },
        merge=True,
    )

    return {
        "success": True,
        "settings": settings,
    }


@router.post("/me/login")
@limiter.limit("30/minute")
async def record_user_login(
    request: Request,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Record user login event."""
    db = get_db()
    doc_ref = db.collection(COLLECTIONS["users"]).document(current_user.uid)

    doc_ref.set(
        {
            "email": current_user.email,
            "name": current_user.name,
            "picture": current_user.picture,
            "last_login": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
        },
        merge=True,
    )

    return {
        "success": True,
        "last_login": datetime.utcnow().isoformat(),
    }


@router.get("/me/usage")
@limiter.limit("30/minute")
async def get_user_usage(
    request: Request,
    current_user: CurrentUser = Depends(get_current_user),
):
    """Get user's API usage statistics."""
    # In production, would track actual usage
    return {
        "events_tracked": 0,
        "sessions_recorded": 0,
        "api_calls_today": 0,
        "api_calls_month": 0,
        "rate_limit": 60,
        "rate_limit_remaining": 60,
    }
