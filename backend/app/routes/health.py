from fastapi import APIRouter

from app.config import settings
from app.schemas.health import HealthResponse

router = APIRouter(prefix="/api", tags=["health"])


@router.get("/health", response_model=HealthResponse)
def get_health() -> HealthResponse:
    """Return service availability status without accessing user data."""
    return HealthResponse(
        status="ok",
        service="swarsathi-backend",
        version=settings.app_version,
        environment=settings.app_env,
    )
