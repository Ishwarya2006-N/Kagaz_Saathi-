import json
import logging
import re

import httpx
from pydantic import ValidationError

from app.config import Settings, settings
from app.schemas.answer import (
    ExtractResponse,
    LLMExtractionPayload,
    SENSITIVE_FIELD_IDS,
    SupportedLanguage,
)

# Logger intentionally emits only non-PII operational metadata (never utterances/values).
logger = logging.getLogger("swarsathi.llm")


class LLMConfigurationError(Exception):
    """Raised when LLM provider configuration or credentials are missing."""


class LLMTimeoutError(Exception):
    """Raised when the upstream LLM provider times out."""


class LLMProviderError(Exception):
    """Raised when the upstream LLM provider fails safely without leaking data."""


class LLMMalformedResponseError(Exception):
    """Raised when the upstream LLM returns malformed or invalid JSON."""


FIELD_EXTRACTION_INSTRUCTIONS: dict[str, str] = {
    "full_name": (
        "Extract only the citizen's full personal name from conversational phrasing "
        "(e.g. 'My name is Lakshmi', 'मेरा नाम लक्ष्मी है', 'என் பெயர் லட்சுமி', 'ನನ್ನ ಹೆಸರು ಲಕ್ಷ್ಮಿ')."
    ),
    "father_or_husband_name": (
        "Extract only the father's or husband's name from conversational phrasing."
    ),
    "date_of_birth": (
        "Extract the date of birth. If a full date is spoken in English, Hindi, Tamil, "
        "Kannada, or Hinglish, normalize to YYYY-MM-DD when day, month, and year are clear; "
        "if partial or ambiguous, return an empty value with low confidence."
    ),
    "gender": (
        "Extract gender and normalize to one of: Female, Male, or Other."
    ),
    "village": (
        "Extract only the village or town name from conversational phrasing."
    ),
    "district": (
        "Extract only the district name from conversational phrasing."
    ),
}


def build_extraction_prompt(field_id: str, language: SupportedLanguage) -> str:
    """Build a strict system prompt for non-sensitive field extraction."""
    field_rule = FIELD_EXTRACTION_INSTRUCTIONS.get(
        field_id, "Extract the requested field value concisely."
    )
    return (
        "You are a precise multilingual government-form extraction assistant for India.\n"
        f"Target form field: {field_id}\n"
        f"Expected citizen language: {language} (may include mixed Hindi/English or Hinglish).\n"
        f"Task: {field_rule}\n"
        "Rules:\n"
        "1. Never invent, guess, or fill in missing details.\n"
        "2. If the utterance does not clearly answer the target field, return {\"value\": \"\", \"confidence\": 0.0}.\n"
        "3. Return ONLY valid JSON matching {\"value\": string, \"confidence\": number between 0 and 1}.\n"
    )


def _strip_code_fences(raw_text: str) -> str:
    cleaned = raw_text.strip()
    fence_match = re.match(r"^```(?:json)?\s*(.*?)\s*```$", cleaned, re.DOTALL | re.IGNORECASE)
    if fence_match:
        return fence_match.group(1).strip()
    return cleaned


def parse_llm_json(raw_text: str) -> LLMExtractionPayload:
    """Strictly parse and validate the LLM JSON output."""
    if not raw_text or not raw_text.strip():
        raise LLMMalformedResponseError("Provider returned an empty extraction payload.")

    cleaned = _strip_code_fences(raw_text)
    try:
        parsed = json.loads(cleaned)
    except json.JSONDecodeError as exc:
        raise LLMMalformedResponseError("Provider returned malformed JSON.") from exc

    if not isinstance(parsed, dict):
        raise LLMMalformedResponseError("Provider JSON payload must be an object.")

    try:
        return LLMExtractionPayload.model_validate(parsed)
    except ValidationError as exc:
        raise LLMMalformedResponseError("Provider JSON failed schema validation.") from exc


class LLMService:
    """Configurable, privacy-preserving LLM extraction client."""

    def __init__(
        self,
        config: Settings | None = None,
        transport: httpx.AsyncBaseTransport | None = None,
    ) -> None:
        self.config = config or settings
        self.transport = transport

    def _resolve_endpoint_and_headers(self) -> tuple[str, dict[str, str]]:
        provider = self.config.llm_provider
        api_key = self.config.llm_api_key

        if not api_key:
            raise LLMConfigurationError("LLM API key is not configured.")

        if provider in ("openai", "openai_compatible"):
            base_url = (
                self.config.llm_base_url.rstrip("/")
                or "https://api.openai.com/v1"
            )
            return (
                f"{base_url}/chat/completions",
                {
                    "Authorization": f"Bearer {api_key}",
                    "Content-Type": "application/json",
                },
            )

        if provider == "gemini":
            base_url = (
                self.config.llm_base_url.rstrip("/")
                or "https://generativelanguage.googleapis.com/v1beta"
            )
            model = self.config.llm_model or "gemini-2.5-flash"
            return (
                f"{base_url}/models/{model}:generateContent",
                {
                    "x-goog-api-key": api_key,
                    "Content-Type": "application/json",
                },
            )

        raise LLMConfigurationError("Unsupported LLM provider configured.")

    def _build_request_body(
        self, field_id: str, language: SupportedLanguage, utterance: str
    ) -> dict:
        system_prompt = build_extraction_prompt(field_id, language)
        if self.config.llm_provider == "gemini":
            return {
                "systemInstruction": {"parts": [{"text": system_prompt}]},
                "contents": [{"role": "user", "parts": [{"text": utterance}]}],
                "generationConfig": {
                    "temperature": 0.0,
                    "responseMimeType": "application/json",
                },
            }

        return {
            "model": self.config.llm_model or "gpt-4o-mini",
            "temperature": 0.0,
            "response_format": {"type": "json_object"},
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": utterance},
            ],
        }

    def _extract_raw_content(self, provider_json: dict) -> str:
        try:
            if self.config.llm_provider == "gemini":
                candidates = provider_json.get("candidates") or []
                parts = candidates[0]["content"]["parts"]
                return str(parts[0]["text"])

            choices = provider_json.get("choices") or []
            return str(choices[0]["message"]["content"])
        except (KeyError, IndexError, TypeError) as exc:
            raise LLMMalformedResponseError(
                "Unexpected provider response envelope."
            ) from exc

    async def extract_field(
        self,
        field_id: str,
        language: SupportedLanguage,
        utterance: str,
    ) -> ExtractResponse:
        if field_id in SENSITIVE_FIELD_IDS:
            raise ValueError("Sensitive fields must never be sent to an LLM.")

        url, headers = self._resolve_endpoint_and_headers()
        payload = self._build_request_body(field_id, language, utterance)
        max_attempts = 1 + self.config.llm_max_retries

        last_exc: Exception | None = None
        async with httpx.AsyncClient(
            timeout=self.config.llm_timeout_seconds,
            transport=self.transport,
        ) as client:
            for attempt in range(max_attempts):
                try:
                    response = await client.post(url, headers=headers, json=payload)
                except httpx.TimeoutException as exc:
                    last_exc = exc
                    logger.warning(
                        "LLM timeout on field=%s lang=%s attempt=%d",
                        field_id,
                        language,
                        attempt + 1,
                    )
                    if attempt + 1 < max_attempts:
                        continue
                    raise LLMTimeoutError("LLM extraction request timed out.") from exc
                except httpx.RequestError as exc:
                    last_exc = exc
                    logger.warning(
                        "LLM network error on field=%s lang=%s attempt=%d",
                        field_id,
                        language,
                        attempt + 1,
                    )
                    if attempt + 1 < max_attempts:
                        continue
                    raise LLMProviderError("Failed to reach LLM provider.") from exc

                if response.status_code in (429, 500, 502, 503, 504):
                    logger.warning(
                        "LLM transient HTTP status=%d on field=%s lang=%s attempt=%d",
                        response.status_code,
                        field_id,
                        language,
                        attempt + 1,
                    )
                    if attempt + 1 < max_attempts:
                        continue
                    raise LLMProviderError("LLM provider is temporarily unavailable.")

                if response.status_code >= 400:
                    logger.error(
                        "LLM client error status=%d on field=%s lang=%s",
                        response.status_code,
                        field_id,
                        language,
                    )
                    raise LLMProviderError("LLM extraction request was rejected.")

                try:
                    envelope = response.json()
                except ValueError as exc:
                    raise LLMMalformedResponseError(
                        "Provider did not return valid JSON."
                    ) from exc

                raw_text = self._extract_raw_content(envelope)
                extracted = parse_llm_json(raw_text)

                if not extracted.value:
                    return ExtractResponse(
                        field_id=field_id,
                        language=language,
                        value="",
                        confidence=extracted.confidence,
                        accepted=False,
                        reason="empty_extraction",
                    )

                if extracted.confidence < self.config.llm_confidence_threshold:
                    return ExtractResponse(
                        field_id=field_id,
                        language=language,
                        value="",
                        confidence=extracted.confidence,
                        accepted=False,
                        reason="low_confidence",
                    )

                return ExtractResponse(
                    field_id=field_id,
                    language=language,
                    value=extracted.value,
                    confidence=extracted.confidence,
                    accepted=True,
                    reason="ok",
                )

        raise LLMProviderError("LLM extraction failed.") from last_exc


default_llm_service = LLMService()
