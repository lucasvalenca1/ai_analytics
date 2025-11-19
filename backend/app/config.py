from pydantic_settings import BaseSettings
from functools import lru_cache
import os


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    # App settings
    APP_NAME: str = "AI Analytics API"
    APP_VERSION: str = "1.0.0"
    DEBUG: bool = False

    # Firebase settings
    FIREBASE_PROJECT_ID: str = ""
    FIREBASE_CREDENTIALS_PATH: str = ""

    # Google Gemini AI settings
    GOOGLE_AI_API_KEY: str = ""
    GEMINI_MODEL: str = "gemini-pro"

    # CORS settings
    CORS_ORIGINS: list = [
        "http://localhost:3000",
        "http://localhost:5173",
        "https://aiproductanalytics.smart8.co.uk",
    ]

    # Rate limiting
    RATE_LIMIT_PER_MINUTE: int = 60

    # Data retention (days)
    DATA_RETENTION_DAYS: int = 365

    class Config:
        env_file = ".env"
        case_sensitive = True


@lru_cache()
def get_settings() -> Settings:
    """Get cached settings instance."""
    return Settings()


settings = get_settings()
