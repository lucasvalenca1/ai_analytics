from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum


# Enums
class EventCategory(str, Enum):
    NAVIGATION = "navigation"
    INTERACTION = "interaction"
    CONVERSION = "conversion"
    ERROR = "error"
    CUSTOM = "custom"


class DeviceType(str, Enum):
    DESKTOP = "desktop"
    MOBILE = "mobile"
    TABLET = "tablet"


# Base models
class TimestampModel(BaseModel):
    """Base model with timestamps."""
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)


# User models
class User(TimestampModel):
    """User model for Firestore."""
    id: str
    email: str
    display_name: Optional[str] = None
    photo_url: Optional[str] = None
    last_login: Optional[datetime] = None
    settings: Dict[str, Any] = Field(default_factory=dict)


class UserCreate(BaseModel):
    """Model for creating a user."""
    email: str
    display_name: Optional[str] = None
    photo_url: Optional[str] = None


# Event models
class Event(TimestampModel):
    """Event model for Firestore."""
    id: Optional[str] = None
    project_id: str
    user_id: Optional[str] = None
    session_id: str
    name: str
    category: EventCategory = EventCategory.CUSTOM
    properties: Dict[str, Any] = Field(default_factory=dict)
    timestamp: datetime = Field(default_factory=datetime.utcnow)

    # Device info
    device_type: Optional[DeviceType] = None
    browser: Optional[str] = None
    os: Optional[str] = None

    # Location info (anonymized)
    country: Optional[str] = None
    region: Optional[str] = None
    city: Optional[str] = None

    # Page info
    page_url: Optional[str] = None
    page_title: Optional[str] = None
    referrer: Optional[str] = None


class EventCreate(BaseModel):
    """Model for creating an event."""
    name: str
    category: EventCategory = EventCategory.CUSTOM
    properties: Dict[str, Any] = Field(default_factory=dict)
    timestamp: Optional[datetime] = None
    user_id: Optional[str] = None
    session_id: Optional[str] = None

    # Optional metadata
    device_type: Optional[str] = None
    browser: Optional[str] = None
    os: Optional[str] = None
    country: Optional[str] = None
    page_url: Optional[str] = None
    page_title: Optional[str] = None
    referrer: Optional[str] = None


class EventBatch(BaseModel):
    """Model for batch event ingestion."""
    events: List[EventCreate]


# Session models
class Session(TimestampModel):
    """Session model for Firestore."""
    id: Optional[str] = None
    project_id: str
    user_id: Optional[str] = None
    start_time: datetime
    end_time: Optional[datetime] = None
    duration_seconds: int = 0

    # Session metadata
    device_type: Optional[DeviceType] = None
    browser: Optional[str] = None
    os: Optional[str] = None
    country: Optional[str] = None

    # Engagement
    page_views: int = 0
    events_count: int = 0
    is_bounce: bool = True

    # Entry/exit pages
    entry_page: Optional[str] = None
    exit_page: Optional[str] = None


class SessionCreate(BaseModel):
    """Model for creating a session."""
    user_id: Optional[str] = None
    device_type: Optional[str] = None
    browser: Optional[str] = None
    os: Optional[str] = None
    country: Optional[str] = None
    entry_page: Optional[str] = None


# Metrics models
class DailyMetrics(BaseModel):
    """Daily aggregated metrics."""
    date: str  # YYYY-MM-DD format
    project_id: str

    # User metrics
    dau: int = 0  # Daily Active Users
    new_users: int = 0
    returning_users: int = 0

    # Session metrics
    total_sessions: int = 0
    avg_session_duration: float = 0.0
    bounce_rate: float = 0.0

    # Event metrics
    total_events: int = 0
    unique_events: int = 0

    # Engagement
    pages_per_session: float = 0.0
    engagement_score: float = 0.0

    # Device breakdown
    desktop_users: int = 0
    mobile_users: int = 0
    tablet_users: int = 0

    # Calculated at aggregation time
    calculated_at: datetime = Field(default_factory=datetime.utcnow)


class MetricsSummary(BaseModel):
    """Summary metrics with change indicators."""
    value: float
    change: float  # Percentage change
    trend: str  # "up" or "down"


class DashboardMetrics(BaseModel):
    """Complete dashboard metrics response."""
    dau: MetricsSummary
    mau: MetricsSummary
    churn: MetricsSummary
    engagement: MetricsSummary
    revenue: Optional[MetricsSummary] = None


# Insight models
class AIInsight(BaseModel):
    """AI-generated insight."""
    type: str  # "positive", "warning", "info"
    title: str
    description: str
    action: str  # Recommended action
    confidence: float = 0.8


# Funnel models
class FunnelStep(BaseModel):
    """Single step in a funnel."""
    name: str
    users: int
    conversion_rate: float
    avg_time: str


class Funnel(BaseModel):
    """Complete funnel data."""
    name: str
    steps: List[FunnelStep]


# Response models
class PaginatedResponse(BaseModel):
    """Paginated response wrapper."""
    data: List[Any]
    total: int
    page: int
    per_page: int
    has_more: bool
