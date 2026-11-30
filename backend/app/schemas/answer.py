import math
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

SupportedLanguage = Literal["ta-IN", "kn-IN", "hi-IN", "en-IN"]

SENSITIVE_FIELD_IDS: frozenset[str] = frozenset(
    {"aadhaar_number", "mobile_number", "bank_account_number"}
)

NON_SENSITIVE_FIELD_IDS: frozenset[str] = frozenset(
    {
        "full_name",
        "father_or_husband_name",
        "date_of_birth",
        "gender",
        "village",
        "district",
    }
)


class ExtractRequest(BaseModel):
    """Validated request payload for non-sensitive AI answer extraction."""

    model_config = ConfigDict(extra="forbid")

    field_id: str = Field(min_length=1, max_length=64)
    language: SupportedLanguage
    utterance: str = Field(min_length=1, max_length=500)

    @field_validator("field_id", "utterance")
    @classmethod
    def strip_non_empty(cls, v: str) -> str:
        cleaned = v.strip()
        if not cleaned:
            raise ValueError("Field must not be blank.")
        return cleaned


class LLMExtractionPayload(BaseModel):
    """Strict structured JSON schema expected from the LLM provider."""

    model_config = ConfigDict(extra="forbid")

    value: str = Field(max_length=200)
    confidence: float = Field(ge=0.0, le=1.0)

    @field_validator("value")
    @classmethod
    def normalize_value(cls, v: str) -> str:
        return v.strip()

    @field_validator("confidence")
    @classmethod
    def validate_finite_confidence(cls, v: float) -> float:
        if not math.isfinite(v):
            raise ValueError("Confidence must be a finite number.")
        return round(v, 4)


class ExtractResponse(BaseModel):
    """Validated extraction result returned by POST /api/extract."""

    field_id: str
    language: SupportedLanguage
    value: str
    confidence: float = Field(ge=0.0, le=1.0)
    accepted: bool
    reason: Literal["ok", "low_confidence", "empty_extraction"]
