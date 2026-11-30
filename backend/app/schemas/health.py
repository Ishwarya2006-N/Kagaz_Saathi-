from pydantic import BaseModel


class HealthResponse(BaseModel):
    """Health-check payload returned by /api/health."""

    status: str
    service: str
    version: str
    environment: str
