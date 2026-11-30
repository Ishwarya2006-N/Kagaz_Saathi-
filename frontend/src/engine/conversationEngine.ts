import type { FormFieldDefinition } from '../types/form';
import type { SupportedLanguageCode } from '../types/language';
import {
  validateFieldValue,
  type BankAccountValidationRule,
  type ValidationErrorCode,
} from './validation';

export interface AnswerExtractionResult {
  ok: boolean;
  normalizedValue: string;
  spokenReadback: string;
  uncertain: boolean;
  reason?:
    | 'empty'
    | 'invalid-digits'
    | 'too-short'
    | 'low-confidence'
    | 'network-fallback'
    | 'validation';
  validationError?: ValidationErrorCode;
}

export interface ExtractAnswerParams {
  field: FormFieldDefinition;
  rawTranscript: string;
  language: SupportedLanguageCode;
  bankAccountRule?: BankAccountValidationRule;
}

/**
 * Pluggable answer-processing boundary.
 * Sensitive numeric fields always use DeterministicLocalAnswerProcessor locally;
 * non-sensitive conversational fields can be handled asynchronously by ApiAnswerProcessor.
 */
export interface AnswerProcessor {
  readonly mode: 'deterministic-local' | 'llm';
  extractAnswer(
    params: ExtractAnswerParams,
  ): AnswerExtractionResult | Promise<AnswerExtractionResult>;
}

const UNICODE_DIGIT_MAP: Record<string, string> = {
  '०': '0',
  '१': '1',
  '२': '2',
  '३': '3',
  '४': '4',
  '५': '5',
  '६': '6',
  '७': '7',
  '८': '8',
  '९': '9',
  '௦': '0',
  '௧': '1',
  '௨': '2',
  '௩': '3',
  '௪': '4',
  '௫': '5',
  '௬': '6',
  '௭': '7',
  '௮': '8',
  '௯': '9',
  '೦': '0',
  '೧': '1',
  '೨': '2',
  '೩': '3',
  '೪': '4',
  '೫': '5',
  '೬': '6',
  '೭': '7',
  '೮': '8',
  '೯': '9',
};

const NUMBER_WORD_MAP: Record<string, string> = {
  // English digit words
  zero: '0',
  oh: '0',
  one: '1',
  two: '2',
  three: '3',
  four: '4',
  five: '5',
  six: '6',
  seven: '7',
  eight: '8',
  nine: '9',
  // Hindi Devanagari number words (0-9)
  शून्य: '0',
  सून्य: '0',
  जीरो: '0',
  ज़िरो: '0',
  एक: '1',
  दो: '2',
  तीन: '3',
  चार: '4',
  पाँच: '5',
  पांच: '5',
  छह: '6',
  छे: '6',
  सात: '7',
  आठ: '8',
  नौ: '9',
  // Romanized Hindi number words (0-9)
  shunya: '0',
  ek: '1',
  teen: '3',
  char: '4',
  paanch: '5',
  panch: '5',
  chhe: '6',
  che: '6',
  saat: '7',
  aath: '8',
  nau: '9',
};

const REPHRASE_PREFIXES: Record<SupportedLanguageCode, string[]> = {
  'en-IN': [
    'Let us try again. ',
    'Please say it once more slowly. ',
  ],
  'ta-IN': [
    'மீண்டும் ஒருமுறை முயற்சிக்கலாம். ',
    'தயவுசெய்து மெதுவாக மீண்டும் சொல்லுங்கள். ',
  ],
  'kn-IN': [
    'ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸೋಣ. ',
    'ದಯವಿಟ್ಟು ನಿಧಾನವಾಗಿ ಇನ್ನೊಮ್ಮೆ ಹೇಳಿ. ',
  ],
  'hi-IN': [
    'आइए फिर से कोशिश करें। ',
    'कृपया धीरे से एक बार फिर बताएं। ',
  ],
};

const CONFIRMATION_TEMPLATES: Record<SupportedLanguageCode, string> = {
  'en-IN': 'I heard {value}. Is that correct? Say Yes or No.',
  'ta-IN': 'நீங்கள் சொன்னது {value}. இது சரியா? ஆம் அல்லது இல்லை என்று சொல்லுங்கள்.',
  'kn-IN': 'ನೀವು ಹೇಳಿದ್ದು {value}. ಇದು ಸರಿಯೇ? ಹೌದು ಅಥವಾ ಇಲ್ಲ ಎಂದು ಹೇಳಿ.',
  'hi-IN': 'मैंने {value} सुना। क्या यह सही है? हाँ या नहीं बोलें।',
};

export function isNumericField(field: FormFieldDefinition): boolean {
  return field.type === 'sensitive_digits' || field.type === 'tel';
}

export function formatDigitsInGroupsOfFour(digits: string): string {
  const groups = digits.match(/.{1,4}/g);
  return groups ? groups.join(' ') : digits;
}

export function formatDigitsForSpeechReadback(digits: string): string {
  const groups = digits.match(/.{1,4}/g);
  if (!groups) return digits;
  return groups.map((group) => group.split('').join(' ')).join(', ');
}

function normalizeUnicodeDigits(input: string): string {
  return Array.from(input)
    .map((ch) => UNICODE_DIGIT_MAP[ch] ?? ch)
    .join('');
}

/**
 * Extracts a digit sequence from digits and English/Hindi number words while
 * preserving all leading zeros and never guessing/correcting uncertain tokens.
 */
export function extractDigitSequence(rawTranscript: string): {
  digits: string;
  uncertain: boolean;
} {
  const cleaned = normalizeUnicodeDigits(rawTranscript)
    .normalize('NFC')
    .replace(/[-,._]/g, ' ')
    .trim();

  if (!cleaned) {
    return { digits: '', uncertain: true };
  }

  const tokens = cleaned.split(/\s+/);
  let digits = '';
  let uncertain = false;

  for (const token of tokens) {
    const lower = token.toLowerCase();
    if (/^\d+$/.test(lower)) {
      digits += lower;
    } else if (NUMBER_WORD_MAP[lower] !== undefined) {
      digits += NUMBER_WORD_MAP[lower];
    } else {
      uncertain = true;
    }
  }

  return { digits, uncertain };
}

export function buildQuestionPrompt(
  field: FormFieldDefinition,
  language: SupportedLanguageCode,
  rephraseVariant: number,
): string {
  const basePrompt = field.prompts[language];
  if (rephraseVariant <= 0) {
    return basePrompt;
  }
  const prefixes = REPHRASE_PREFIXES[language];
  const prefix = prefixes[(rephraseVariant - 1) % prefixes.length];
  return `${prefix}${basePrompt}`;
}

export function buildConfirmationPrompt(
  field: FormFieldDefinition,
  language: SupportedLanguageCode,
  normalizedValue: string,
): string {
  const spokenValue = isNumericField(field)
    ? formatDigitsForSpeechReadback(normalizedValue)
    : normalizedValue;

  return CONFIRMATION_TEMPLATES[language].replace('{value}', spokenValue);
}

export function formatValueForDisplay(
  field: FormFieldDefinition,
  value: string,
): string {
  if (!value) return value;
  if (isNumericField(field)) {
    return formatDigitsInGroupsOfFour(value);
  }
  return value;
}

export class DeterministicLocalAnswerProcessor implements AnswerProcessor {
  readonly mode = 'deterministic-local' as const;

  extractAnswer({
    field,
    rawTranscript,
    bankAccountRule,
  }: ExtractAnswerParams): AnswerExtractionResult {
    const trimmed = rawTranscript.trim();
    if (!trimmed) {
      if (!field.required) {
        return {
          ok: true,
          normalizedValue: '',
          spokenReadback: '',
          uncertain: false,
        };
      }
      return {
        ok: false,
        normalizedValue: '',
        spokenReadback: '',
        uncertain: true,
        reason: 'empty',
        validationError: 'required',
      };
    }

    const validation = validateFieldValue(field, trimmed, { bankAccountRule });

    if (!validation.valid) {
      return {
        ok: false,
        normalizedValue: isNumericField(field) ? '' : validation.normalizedValue,
        spokenReadback: '',
        uncertain: true,
        reason: isNumericField(field) ? 'invalid-digits' : 'validation',
        validationError: validation.errorCode ?? 'required',
      };
    }

    return {
      ok: true,
      normalizedValue: validation.normalizedValue,
      spokenReadback: isNumericField(field)
        ? formatDigitsInGroupsOfFour(validation.normalizedValue)
        : validation.normalizedValue,
      uncertain: false,
    };
  }
}

export const defaultAnswerProcessor: AnswerProcessor =
  new DeterministicLocalAnswerProcessor();
