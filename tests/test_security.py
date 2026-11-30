import sys
from pathlib import Path

from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[1] / "backend"
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.config import Settings  # noqa: E402
from app.main import app  # noqa: E402
from app.routes.extract import get_llm_service  # noqa: E402
from app.services.llm_service import LLMService  # noqa: E402


def test_cors_allows_configured_origin_and_blocks_disallowed_origin() -> None:
    client = TestClient(app)

    allowed = client.options(
        "/api/health",
        headers={
            "Origin": "http://localhost:5173",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert allowed.status_code == 200
    assert allowed.headers.get("access-control-allow-origin") == "http://localhost:5173"

    blocked = client.options(
        "/api/health",
        headers={
            "Origin": "https://untrusted.example.com",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert blocked.headers.get("access-control-allow-origin") is None


def test_extract_rejects_unexpected_fields_and_missing_api_key_safely(monkeypatch) -> None:
    monkeypatch.setenv("LLM_API_KEY", "")
    monkeypatch.setenv("AI_API_KEY", "")
    service = LLMService(config=Settings())
    app.dependency_overrides[get_llm_service] = lambda: service

    try:
        client = TestClient(app)

        # Extra fields are forbidden by ExtractRequest schema
        extra_field_resp = client.post(
            "/api/extract",
            json={
                "field_id": "full_name",
                "language": "en-IN",
                "utterance": "My name is Lakshmi",
                "unexpected": "nope",
            },
        )
        assert extra_field_resp.status_code == 422

        # Missing API key returns safe 503 without leaking env details
        no_key_resp = client.post(
            "/api/extract",
            json={
                "field_id": "full_name",
                "language": "en-IN",
                "utterance": "My name is Lakshmi",
            },
        )
        assert no_key_resp.status_code == 503
        assert "Lakshmi" not in no_key_resp.text
        assert no_key_resp.headers.get("cache-control") == "no-store, max-age=0"
        assert no_key_resp.headers.get("x-content-type-options") == "nosniff"
    finally:
        app.dependency_overrides.clear()


def test_forms_endpoint_rejects_invalid_and_traversal_names() -> None:
    client = TestClient(app)

    for bad_name in ("..pension", "pension.json", ".env", "bad%20name", "nested%2Ffile"):
        resp = client.get(f"/api/forms/{bad_name}")
        assert resp.status_code == 404


def test_settings_never_expose_api_keys_in_health_endpoint(monkeypatch) -> None:
    monkeypatch.setenv("LLM_API_KEY", "sk-test-secret-do-not-leak")
    client = TestClient(app)

    health = client.get("/api/health")
    assert health.status_code == 200
    assert "sk-test-secret" not in health.text
    assert health.headers.get("x-frame-options") == "DENY"
