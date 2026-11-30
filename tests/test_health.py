import sys
from pathlib import Path

from fastapi.testclient import TestClient

BACKEND_DIR = Path(__file__).resolve().parents[1] / "backend"
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

from app.main import app  # noqa: E402

client = TestClient(app)


def test_health_endpoint_returns_ok() -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "swarsathi-backend"
    assert payload["version"] == "0.1.0"


def test_pension_form_template_endpoint() -> None:
    response = client.get("/api/forms/pension")
    assert response.status_code == 200
    payload = response.json()
    assert payload["id"] == "old-age-pension"
    assert payload["supportedLanguages"] == ["ta-IN", "kn-IN", "hi-IN", "en-IN"]
    assert len(payload["fields"]) == 9
    field_ids = [field["id"] for field in payload["fields"]]
    assert field_ids == [
        "full_name",
        "father_or_husband_name",
        "date_of_birth",
        "gender",
        "village",
        "district",
        "aadhaar_number",
        "mobile_number",
        "bank_account_number",
    ]


def test_missing_form_template_returns_404() -> None:
    response = client.get("/api/forms/nonexistent")
    assert response.status_code == 404


def test_all_four_form_templates_load_cleanly() -> None:
    expected = {
        "pension": "old-age-pension",
        "widow_pension": "widow-pension",
        "disability_pension": "disability-pension",
        "scholarship": "scholarship",
    }
    for slug, expected_id in expected.items():
        resp = client.get(f"/api/forms/{slug}")
        assert resp.status_code == 200
        payload = resp.json()
        assert payload["id"] == expected_id
        assert len(payload["fields"]) >= 9
