from fastapi import APIRouter, Depends, HTTPException

from app.schemas.answer import (
    ExtractRequest,
    ExtractResponse,
    NON_SENSITIVE_FIELD_IDS,
    SENSITIVE_FIELD_IDS,
)
from app.services.llm_service import (
    LLMConfigurationError,
    LLMMalformedResponseError,
    LLMProviderError,
    LLMService,
    LLMTimeoutError,
    default_llm_service,
)

router = APIRouter(prefix="/api", tags=["extraction"])


def get_llm_service() -> LLMService:
    """Dependency provider for LLMService (overridable in tests)."""
    return default_llm_service


@router.post("/extract", response_model=ExtractResponse)
async def extract_answer(
    request: ExtractRequest,
    llm_service: LLMService = Depends(get_llm_service),
) -> ExtractResponse:
    """Extract a structured non-sensitive form field value from citizen speech."""
    if request.field_id in SENSITIVE_FIELD_IDS:
        raise HTTPException(
            status_code=400,
            detail="Sensitive numeric fields must be processed locally.",
        )

    if request.field_id not in NON_SENSITIVE_FIELD_IDS:
        raise HTTPException(
            status_code=422,
            detail="Unsupported form field for extraction.",
        )

    try:
        return await llm_service.extract_field(
            field_id=request.field_id,
            language=request.language,
            utterance=request.utterance,
        )
    except LLMConfigurationError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except LLMTimeoutError as exc:
        raise HTTPException(status_code=504, detail=str(exc)) from exc
    except (LLMMalformedResponseError, LLMProviderError) as exc:
        raise HTTPException(status_code=502, detail=str(exc)) from exc
