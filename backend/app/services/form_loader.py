import json
import re
from pathlib import Path

from app.config import settings
from app.schemas.form import FormTemplate

SAFE_FORM_NAME_PATTERN = re.compile(r"^[a-z0-9_-]+$")


def load_form_template(form_name: str, forms_dir: Path | None = None) -> FormTemplate:
    """Load and validate a JSON form template from disk."""
    if not SAFE_FORM_NAME_PATTERN.fullmatch(form_name):
        raise FileNotFoundError(f"Form template '{form_name}' not found.")

    target_dir = (forms_dir or settings.forms_dir).resolve()
    template_path = (target_dir / f"{form_name}.json").resolve()

    if template_path.parent != target_dir or not template_path.is_file():
        raise FileNotFoundError(f"Form template '{form_name}' not found.")

    raw_data = json.loads(template_path.read_text(encoding="utf-8"))
    return FormTemplate.model_validate(raw_data)
