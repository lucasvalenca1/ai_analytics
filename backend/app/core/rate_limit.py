from slowapi import Limiter
from slowapi.util import get_remote_address
from app.config import settings

# Initialize rate limiter
limiter = Limiter(
    key_func=get_remote_address,
    default_limits=[f"{settings.RATE_LIMIT_PER_MINUTE}/minute"],
)


def get_rate_limit_key(request):
    """Get rate limit key based on user or IP."""
    # Try to get user ID from token
    auth_header = request.headers.get("Authorization", "")
    if auth_header.startswith("Bearer "):
        # Use token hash as key for authenticated users
        token = auth_header.split(" ")[1]
        return f"user:{hash(token)}"

    # Fall back to IP address
    return get_remote_address(request)
