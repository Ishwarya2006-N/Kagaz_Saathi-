import { z } from 'zod';
import {
  DeterministicLocalAnswerProcessor,
  isNumericField,
  type AnswerExtractionResult,
  type AnswerProcessor,
  type ExtractAnswerParams,
} from '../engine/conversationEngine';
import { validateFieldValue } from '../engine/validation';
import type { FormFieldDefinition } from '../types/form';
import type { SupportedLanguageCode } from '../types/language';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? '';
const EXTRACTION_TIMEOUT_MS = 9000;
const MIN_CONFIDENCE_THRESHOLD = 0.6;

export const SENSITIVE_FIELD_IDS = new Set<string>([
  'aadhaar_number',
  'mobile_number',
  'bank_account_number',
]);

export const ExtractResponseSchema = z.object({
  field_id: z.string().min(1),
  language: z.enum(['ta-IN', 'kn-IN', 'hi-IN', 'en-IN']),
  value: z.string(),
  confidence: z.number().min(0).max(1),
  accepted: z.boolean(),
  reason: z.enum(['ok', 'low_confidence', 'empty_extraction']),
});

export type ExtractApiResponse = z.infer<typeof ExtractResponseSchema>;

export function isSensitiveOrNumericField(field: FormFieldDefinition): boolean {
  return (
    field.sensitive ||
    SENSITIVE_FIELD_IDS.has(field.id) ||
    isNumericField(field)
  );
}

async function postExtractOnce(
  fieldId: string,
  language: SupportedLanguageCode,
  utterance: string,
): Promise<ExtractApiResponse> {
  const controller = new AbortController();
  const timer = globalThis.setTimeout(
    () => controller.abort(),
    EXTRACTION_TIMEOUT_MS,
  );

  try {
    const response = await fetch(`${API_BASE_URL}/api/extract`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        field_id: fieldId,
        language,
        utterance,
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Extraction endpoint failed with status ${response.status}`);
    }

    const rawJson: unknown = await response.json();
    return ExtractResponseSchema.parse(rawJson);
  } finally {
    globalThis.clearTimeout(timer);
  }
}

/**
 * Calls POST /api/extract with one automatic retry on network/transient failure.
 */
export async function requestAiExtraction(
  fieldId: string,
  language: SupportedLanguageCode,
  utterance: string,
): Promise<ExtractApiResponse> {
  let lastError: unknown;
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      return await postExtractOnce(fieldId, language, utterance);
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError instanceof Error
    ? lastError
    : new Error('AI extraction request failed.');
}

/**
 * Hybrid AnswerProcessor:
 * - Sensitive fields (Aadhaar, mobile, bank account) are ALWAYS processed locally.
 * - Non-sensitive fields are extracted via the backend AI endpoint with Zod validation.
 */
export class ApiAnswerProcessor implements AnswerProcessor {
  readonly mode = 'llm' as const;
  private readonly localProcessor = new DeterministicLocalAnswerProcessor();

  async extractAnswer({
    field,
    rawTranscript,
    language,
    bankAccountRule,
  }: ExtractAnswerParams): Promise<AnswerExtractionResult> {
    const trimmed = rawTranscript.trim();
    if (!trimmed) {
      return {
        ok: false,
        normalizedValue: '',
        spokenReadback: '',
        uncertain: true,
        reason: 'empty',
        validationError: 'required',
      };
    }

const API_EXTRACTION_SUPPORTED_FIELDS = new Set([
  'full_name',
  'father_or_husband_name',
  'date_of_birth',
  'gender',
  'village',
  'district',
]);

    // Critical safeguard: never send Aadhaar, mobile, or bank details to backend/LLM.
    // Also route form-specific fields not in backend whitelist through deterministic local extraction.
    if (
      isSensitiveOrNumericField(field) ||
      !API_EXTRACTION_SUPPORTED_FIELDS.has(field.id)
    ) {
      return this.localProcessor.extractAnswer({
        field,
        rawTranscript: trimmed,
        language,
        bankAccountRule,
      });
    }

    try {
      const apiResult = await requestAiExtraction(field.id, language, trimmed);

      if (
        !apiResult.accepted ||
        apiResult.confidence < MIN_CONFIDENCE_THRESHOLD ||
        !apiResult.value.trim()
      ) {
        return {
          ok: false,
          normalizedValue: '',
          spokenReadback: '',
          uncertain: true,
          reason: 'low-confidence',
        };
      }

      const validation = validateFieldValue(field, apiResult.value.trim(), {
        bankAccountRule,
      });
      if (!validation.valid) {
        return {
          ok: false,
          normalizedValue: '',
          spokenReadback: '',
          uncertain: true,
          reason: 'validation',
          validationError: validation.errorCode ?? 'required',
        };
      }

      return {
        ok: true,
        normalizedValue: validation.normalizedValue,
        spokenReadback: validation.normalizedValue,
        uncertain: false,
      };
    } catch {
      return {
        ok: false,
        normalizedValue: '',
        spokenReadback: '',
        uncertain: true,
        reason: 'network-fallback',
      };
    }
  }
}

export const defaultAiAnswerProcessor: AnswerProcessor =
  new ApiAnswerProcessor();
