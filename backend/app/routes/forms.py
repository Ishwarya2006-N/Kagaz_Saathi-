from fastapi import APIRouter, HTTPException

from app.schemas.form import FormTemplate
from app.services.form_loader import load_form_template

router = APIRouter(prefix="/api/forms", tags=["forms"])


@router.get("/{form_name}", response_model=FormTemplate)
def get_form_template(form_name: str) -> FormTemplate:
    """Return the validated JSON form template metadata."""
    try:
        return load_form_template(form_name)
    except FileNotFoundError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
