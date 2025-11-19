"""
Firebase Functions entry point for AI Analytics API.

This file is used by Firebase Functions to run the FastAPI application.
For local development, use: uvicorn app.main:app --reload --port 8000
"""

from functions_framework import http
from app.main import app

# Export for Firebase Functions
@http
def api(request):
    """HTTP Cloud Function entry point."""
    from mangum import Mangum
    handler = Mangum(app)
    return handler(request)


# For local development
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
