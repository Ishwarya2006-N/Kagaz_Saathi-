from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.routes.extract import router as extract_router
from app.routes.forms import router as forms_router
from app.routes.health import router as health_router


def create_app() -> FastAPI:
    """Create and configure the SwarSathi FastAPI application."""
    is_restricted_env = settings.app_env.lower() in ("production", "staging")
    application = FastAPI(
        title=settings.app_name,
        version=settings.app_version,
        description="Voice-first multilingual government form assistant API.",
        debug=False,
        docs_url=None if is_restricted_env else "/docs",
        redoc_url=None if is_restricted_env else "/redoc",
        openapi_url=None if is_restricted_env else "/openapi.json",
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins,
        allow_credentials=False,
        allow_methods=["GET", "POST"],
        allow_headers=["Content-Type", "Accept"],
    )

    @application.middleware("http")
    async def add_security_headers(request: Request, call_next):
        response = await call_next(request)
        response.headers.setdefault("X-Content-Type-Options", "nosniff")
        response.headers.setdefault("X-Frame-Options", "DENY")
        response.headers.setdefault("Referrer-Policy", "no-referrer")
        if request.url.path.startswith("/api/extract"):
            response.headers["Cache-Control"] = "no-store, max-age=0"
        return response

    application.include_router(health_router)
    application.include_router(forms_router)
    application.include_router(extract_router)
    return application


app = create_app()
