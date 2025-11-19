import firebase_admin
from firebase_admin import credentials, firestore
from google.cloud.firestore import Client
import os

from app.config import settings

# Global Firestore client
_db: Client = None


def initialize_firebase():
    """Initialize Firebase Admin SDK."""
    global _db

    if _db is not None:
        return _db

    try:
        # Check if already initialized
        firebase_admin.get_app()
    except ValueError:
        # Initialize with credentials
        if settings.FIREBASE_CREDENTIALS_PATH and os.path.exists(
            settings.FIREBASE_CREDENTIALS_PATH
        ):
            cred = credentials.Certificate(settings.FIREBASE_CREDENTIALS_PATH)
            firebase_admin.initialize_app(cred, {
                "projectId": settings.FIREBASE_PROJECT_ID,
            })
        elif settings.FIREBASE_PROJECT_ID:
            # Use default credentials (for Cloud Functions)
            firebase_admin.initialize_app(options={
                "projectId": settings.FIREBASE_PROJECT_ID,
            })
        else:
            # Use Application Default Credentials
            firebase_admin.initialize_app()

    _db = firestore.client()
    return _db


def get_db() -> Client:
    """Get Firestore client instance."""
    global _db
    if _db is None:
        _db = initialize_firebase()
    return _db


# Collection names
COLLECTIONS = {
    "users": "users",
    "events": "events",
    "sessions": "sessions",
    "daily_metrics": "daily_metrics",
    "aggregated_metrics": "aggregated_metrics",
}


# Helper functions for common operations
async def create_document(collection: str, data: dict, doc_id: str = None):
    """Create a document in Firestore."""
    db = get_db()
    if doc_id:
        doc_ref = db.collection(collection).document(doc_id)
        doc_ref.set(data)
    else:
        doc_ref = db.collection(collection).add(data)
    return doc_ref


async def get_document(collection: str, doc_id: str):
    """Get a document from Firestore."""
    db = get_db()
    doc_ref = db.collection(collection).document(doc_id)
    doc = doc_ref.get()
    if doc.exists:
        return {"id": doc.id, **doc.to_dict()}
    return None


async def update_document(collection: str, doc_id: str, data: dict):
    """Update a document in Firestore."""
    db = get_db()
    doc_ref = db.collection(collection).document(doc_id)
    doc_ref.update(data)
    return True


async def delete_document(collection: str, doc_id: str):
    """Delete a document from Firestore."""
    db = get_db()
    doc_ref = db.collection(collection).document(doc_id)
    doc_ref.delete()
    return True


async def query_collection(
    collection: str,
    filters: list = None,
    order_by: str = None,
    limit: int = None,
    start_after: str = None,
):
    """Query documents from a collection."""
    db = get_db()
    query = db.collection(collection)

    # Apply filters
    if filters:
        for field, op, value in filters:
            query = query.where(field, op, value)

    # Apply ordering
    if order_by:
        if order_by.startswith("-"):
            query = query.order_by(
                order_by[1:], direction=firestore.Query.DESCENDING
            )
        else:
            query = query.order_by(order_by)

    # Apply pagination
    if start_after:
        start_doc = db.collection(collection).document(start_after).get()
        if start_doc.exists:
            query = query.start_after(start_doc)

    if limit:
        query = query.limit(limit)

    # Execute query
    docs = query.stream()
    return [{"id": doc.id, **doc.to_dict()} for doc in docs]
