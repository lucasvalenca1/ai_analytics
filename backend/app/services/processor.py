from datetime import datetime
from typing import Dict, Any, Optional
import logging

from app.db.models import EventCreate, Event, SessionCreate
from app.db.firestore import get_db, COLLECTIONS

logger = logging.getLogger(__name__)


class EventProcessor:
    """Service for processing and validating events."""

    def __init__(self, project_id: str):
        self.project_id = project_id
        self.db = get_db()

    def validate_event(self, event: EventCreate) -> tuple[bool, Optional[str]]:
        """
        Validate event data.

        Returns:
            Tuple of (is_valid, error_message)
        """
        # Check required fields
        if not event.name or len(event.name) == 0:
            return False, "Event name is required"

        if len(event.name) > 100:
            return False, "Event name too long (max 100 characters)"

        # Validate category
        if event.category not in ["navigation", "interaction", "conversion", "error", "custom"]:
            return False, "Invalid event category"

        # Validate properties size
        if event.properties and len(str(event.properties)) > 10000:
            return False, "Event properties too large (max 10KB)"

        # Validate timestamp
        if event.timestamp:
            # Check if timestamp is not in the future
            if event.timestamp > datetime.utcnow():
                return False, "Event timestamp cannot be in the future"

            # Check if timestamp is not too old (more than 30 days)
            if (datetime.utcnow() - event.timestamp).days > 30:
                return False, "Event timestamp too old (max 30 days)"

        return True, None

    def process_event(self, event: EventCreate, session_id: str) -> Event:
        """
        Process and enrich event data.

        Args:
            event: Raw event data
            session_id: Associated session ID

        Returns:
            Processed Event object
        """
        # Set timestamp if not provided
        if not event.timestamp:
            event.timestamp = datetime.utcnow()

        # Create Event object with project metadata
        processed_event = Event(
            project_id=self.project_id,
            session_id=session_id,
            **event.model_dump(),
        )

        # Enrich with computed fields
        processed_event = self._enrich_event(processed_event)

        return processed_event

    def _enrich_event(self, event: Event) -> Event:
        """Add computed fields to event."""
        # Parse page URL for additional metadata
        if event.page_url:
            # Extract path from URL
            try:
                from urllib.parse import urlparse
                parsed = urlparse(event.page_url)
                if not event.properties:
                    event.properties = {}
                event.properties["page_path"] = parsed.path
                event.properties["page_query"] = parsed.query
            except Exception:
                pass

        # Add day of week and hour for time-based analysis
        if event.timestamp:
            event.properties = event.properties or {}
            event.properties["day_of_week"] = event.timestamp.strftime("%A")
            event.properties["hour_of_day"] = event.timestamp.hour

        return event

    def sanitize_user_data(self, data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Sanitize user data for privacy compliance.

        Removes PII and sensitive information.
        """
        # Fields that might contain PII
        pii_fields = [
            "email",
            "phone",
            "name",
            "address",
            "ip_address",
            "full_ip",
            "credit_card",
        ]

        sanitized = data.copy()

        for field in pii_fields:
            if field in sanitized:
                del sanitized[field]

        # Anonymize IP if present
        if "ip" in sanitized:
            # Keep only first 3 octets for IPv4
            parts = sanitized["ip"].split(".")
            if len(parts) == 4:
                sanitized["ip"] = f"{parts[0]}.{parts[1]}.{parts[2]}.0"

        return sanitized

    async def increment_session_page_view(self, session_id: str):
        """Increment page view count for a session."""
        from google.cloud.firestore import Increment

        doc_ref = self.db.collection(COLLECTIONS["sessions"]).document(session_id)
        doc = doc_ref.get()

        if doc.exists:
            doc_ref.update({
                "page_views": Increment(1),
                "is_bounce": False,  # More than 1 page view
                "updated_at": datetime.utcnow(),
            })

    async def update_session_exit(self, session_id: str, page_url: str):
        """Update session exit page."""
        doc_ref = self.db.collection(COLLECTIONS["sessions"]).document(session_id)
        doc = doc_ref.get()

        if doc.exists:
            doc_ref.update({
                "exit_page": page_url,
                "updated_at": datetime.utcnow(),
            })

    def detect_anomalies(self, event: Event) -> list[str]:
        """
        Detect potential anomalies in event data.

        Returns:
            List of anomaly warnings
        """
        warnings = []

        # Detect potential spam/bot behavior
        if event.properties:
            # Check for suspicious patterns
            user_agent = event.properties.get("user_agent", "")
            if "bot" in user_agent.lower() or "crawler" in user_agent.lower():
                warnings.append("Potential bot traffic")

            # Check for rapid fire events (would need session history)
            # This is simplified - in production would check time between events
            pass

        # Detect unusual event patterns
        if event.category == "error" and event.properties:
            error_count = event.properties.get("error_count", 0)
            if error_count > 10:
                warnings.append("High error count detected")

        return warnings
