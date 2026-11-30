import json
import logging
import sys
from pathlib import Path

import httpx
from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[1] / "backend"
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.config import Settings  # noqa: E402
from app.main import app  # noqa: E402
from app.routes.extract import get_llm_service  # noqa: E402
from app.services.llm_service import LLMService  # noqa: E402


def _make_settings(monkeypatch, **overrides: str) -> Settings:
    monkeypatch.setenv("LLM_PROVIDER", overrides.get("LLM_PROVIDER", "openai"))
    monkeypatch.setenv("LLM_API_KEY", overrides.get("LLM_API_KEY", "test-key-not-real"))
    monkeypatch.setenv("LLM_MODEL", overrides.get("LLM_MODEL", "gpt-4o-mini"))
    monkeypatch.setenv("LLM_CONFIDENCE_THRESHOLD", overrides.get("LLM_CONFIDENCE_THRESHOLD", "0.60"))
    monkeypatch.setenv("LLM_MAX_RETRIES", overrides.get("LLM_MAX_RETRIES", "1"))
    return Settings()


def _override_llm_service(service: LLMService):
    app.dependency_overrides[get_llm_service] = lambda: service


def test_extract_natural_phrases_all_four_languages_and_dates(monkeypatch) -> None:
    cases = [
        ("ta-IN", "full_name", "என் பெயர் லட்சுமி", "லட்சுமி", 0.96),
        ("kn-IN", "full_name", "ನನ್ನ ಹೆಸರು ಲಕ್ಷ್ಮಿ", "ಲಕ್ಷ್ಮಿ", 0.95),
        ("hi-IN", "full_name", "मेरा नाम लक्ष्मी है", "लक्ष्मी", 0.97),
        ("en-IN", "full_name", "My name is Lakshmi.", "Lakshmi", 0.98),
        ("en-IN", "date_of_birth", "I was born on 15 August 1955", "1955-08-15", 0.92),
        ("hi-IN", "village", "Mera village Rampur hai", "Rampur", 0.91),
    ]

    for language, field_id, utterance, expected_value, confidence in cases:
        def handler(_request: httpx.Request) -> httpx.Response:
            return httpx.Response(
                200,
                json={
                    "choices": [
                        {
                            "message": {
                                "content": json.dumps(
                                    {"value": expected_value, "confidence": confidence}
                                )
                            }
                        }
                    ]
                },
            )

        service = LLMService(
            config=_make_settings(monkeypatch),
            transport=httpx.MockTransport(handler),
        )
        _override_llm_service(service)

        try:
            client = TestClient(app)
            response = client.post(
                "/api/extract",
                json={
                    "field_id": field_id,
                    "language": language,
                    "utterance": utterance,
                },
            )
            assert response.status_code == 200
            body = response.json()
            assert body["value"] == expected_value
            assert body["confidence"] == confidence
            assert body["accepted"] is True
            assert body["reason"] == "ok"
        finally:
            app.dependency_overrides.clear()


def test_extract_rejects_low_confidence_below_threshold(monkeypatch) -> None:
    def handler(_request: httpx.Request) -> httpx.Response:
        return httpx.Response(
            200,
            json={
                "choices": [
                    {
                        "message": {
                            "content": json.dumps({"value": "Maybe Ram", "confidence": 0.42})
                        }
                    }
                ]
            },
        )

    service = LLMService(
        config=_make_settings(monkeypatch),
        transport=httpx.MockTransport(handler),
    )
    _override_llm_service(service)

    try:
        client = TestClient(app)
        response = client.post(
            "/api/extract",
            json={
                "field_id": "full_name",
                "language": "en-IN",
                "utterance": "uh maybe something like ram",
            },
        )
        assert response.status_code == 200
        body = response.json()
        assert body["accepted"] is False
        assert body["value"] == ""
        assert body["reason"] == "low_confidence"
    finally:
        app.dependency_overrides.clear()


def test_extract_rejects_malformed_json_and_invalid_confidence(monkeypatch) -> None:
    for raw_content in ["not valid json", json.dumps({"value": "Lakshmi", "confidence": 1.4})]:
        def handler(_request: httpx.Request) -> httpx.Response:
            return httpx.Response(
                200,
                json={"choices": [{"message": {"content": raw_content}}]},
            )

        service = LLMService(
            config=_make_settings(monkeypatch),
            transport=httpx.MockTransport(handler),
        )
        _override_llm_service(service)

        try:
            client = TestClient(app)
            response = client.post(
                "/api/extract",
                json={
                    "field_id": "full_name",
                    "language": "en-IN",
                    "utterance": "My name is Lakshmi",
                },
            )
            assert response.status_code == 502
        finally:
            app.dependency_overrides.clear()


def test_extract_retries_once_on_timeout_and_logs_no_pii(monkeypatch, caplog) -> None:
    attempts = 0
    secret_utterance = "SensitiveCitizenNameXYZ"

    def handler(request: httpx.Request) -> httpx.Response:
        nonlocal attempts
        attempts += 1
        if attempts == 1:
            raise httpx.ReadTimeout("Upstream timed out", request=request)
        return httpx.Response(
            200,
            json={
                "choices": [
                    {
                        "message": {
                            "content": json.dumps(
                                {"value": "Lakshmi", "confidence": 0.93}
                            )
                        }
                    }
                ]
            },
        )

    service = LLMService(
        config=_make_settings(monkeypatch),
        transport=httpx.MockTransport(handler),
    )
    _override_llm_service(service)

    try:
        with caplog.at_level(logging.DEBUG):
            client = TestClient(app)
            response = client.post(
                "/api/extract",
                json={
                    "field_id": "full_name",
                    "language": "en-IN",
                    "utterance": secret_utterance,
                },
            )
        assert response.status_code == 200
        assert attempts == 2
        assert response.json()["value"] == "Lakshmi"
        assert secret_utterance not in caplog.text
    finally:
        app.dependency_overrides.clear()


def test_extract_returns_504_when_retry_also_times_out(monkeypatch, caplog) -> None:
    attempts = 0
    secret_utterance = "PrivateVillageNameABC"

    def handler(request: httpx.Request) -> httpx.Response:
        nonlocal attempts
        attempts += 1
        raise httpx.ReadTimeout("Upstream timed out", request=request)

    service = LLMService(
        config=_make_settings(monkeypatch),
        transport=httpx.MockTransport(handler),
    )
    _override_llm_service(service)

    try:
        with caplog.at_level(logging.DEBUG):
            client = TestClient(app)
            response = client.post(
                "/api/extract",
                json={
                    "field_id": "village",
                    "language": "hi-IN",
                    "utterance": secret_utterance,
                },
            )
        assert response.status_code == 504
        assert attempts == 2
        assert secret_utterance not in caplog.text
        assert secret_utterance not in response.text
    finally:
        app.dependency_overrides.clear()


def test_extract_blocks_sensitive_fields_from_reaching_llm(monkeypatch, caplog) -> None:
    called = False

    def handler(_request: httpx.Request) -> httpx.Response:
        nonlocal called
        called = True
        return httpx.Response(200, json={})

    service = LLMService(
        config=_make_settings(monkeypatch),
        transport=httpx.MockTransport(handler),
    )
    _override_llm_service(service)

    try:
        client = TestClient(app)
        for sensitive_field, sample_value in [
            ("aadhaar_number", "001234567890"),
            ("mobile_number", "9876543210"),
            ("bank_account_number", "000987654321"),
        ]:
            with caplog.at_level(logging.DEBUG):
                response = client.post(
                    "/api/extract",
                    json={
                        "field_id": sensitive_field,
                        "language": "en-IN",
                        "utterance": sample_value,
                    },
                )
            assert response.status_code == 400
            assert called is False
            assert sample_value not in response.text
            assert sample_value not in caplog.text
    finally:
        app.dependency_overrides.clear()
