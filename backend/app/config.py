import os
from pathlib import Path
from dotenv import load_dotenv

BASE_DIR = Path(__file__).resolve().parents[2]
load_dotenv(BASE_DIR / ".env")


def _parse_float(value: str, default: float) -> float:
    try:
        return float(value)
    except (TypeError, ValueError):
        return default


def _parse_int(value: str, default: int) -> int:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


class Settings:
    """Application settings loaded from environment variables."""

    def __init__(self) -> None:
        self.app_name: str = os.getenv("APP_NAME", "SwarSathi Backend")
        self.app_version: str = os.getenv("APP_VERSION", "0.1.0")
        self.app_env: str = os.getenv("APP_ENV", "development")
        self.cors_origins: list[str] = [
            origin.strip()
            for origin in os.getenv(
                "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
            ).split(",")
            if origin.strip()
        ]
        self.forms_dir: Path = Path(
            os.getenv("FORMS_DIR", str(BASE_DIR / "forms"))
        )

        # LLM Extraction Configuration (credentials loaded only from environment)
        self.llm_provider: str = os.getenv("LLM_PROVIDER", "openai").strip().lower()
        self.llm_api_key: str = os.getenv(
            "LLM_API_KEY", os.getenv("AI_API_KEY", "")
        ).strip()
        self.llm_model: str = os.getenv("LLM_MODEL", "gpt-4o-mini").strip()
        self.llm_base_url: str = os.getenv("LLM_BASE_URL", "").strip()
        self.llm_timeout_seconds: float = max(
            1.0, _parse_float(os.getenv("LLM_TIMEOUT_SECONDS", "8.0"), 8.0)
        )
        self.llm_confidence_threshold: float = min(
            1.0,
            max(
                0.0,
                _parse_float(os.getenv("LLM_CONFIDENCE_THRESHOLD", "0.60"), 0.60),
            ),
        )
        self.llm_max_retries: int = max(
            0, min(2, _parse_int(os.getenv("LLM_MAX_RETRIES", "1"), 1))
        )


settings = Settings()
