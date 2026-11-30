import type { SupportedLanguageCode } from '../types/language';

export type VoiceCommandType =
  | 'CONFIRM_YES'
  | 'CONFIRM_NO'
  | 'REPEAT'
  | 'GO_BACK'
  | 'CHANGE_FIELD';

export interface ParsedVoiceCommand {
  type: VoiceCommandType;
  targetFieldId?: string;
  matchedPhrase: string;
}

const COMMAND_PHRASES: Array<{
  type: VoiceCommandType;
  targetFieldId?: string;
  phrases: Record<SupportedLanguageCode, string[]>;
}> = [
  {
    type: 'CONFIRM_YES',
    phrases: {
      'ta-IN': ['ஆம்', 'ஆமாம்', 'சரி'],
      'kn-IN': ['ಹೌದು', 'ಸರಿ'],
      'hi-IN': ['हाँ', 'हां', 'जी हाँ', 'सही'],
      'en-IN': ['yes', 'yeah', 'yep', 'correct', 'confirm'],
    },
  },
  {
    type: 'CONFIRM_NO',
    phrases: {
      'ta-IN': ['இல்லை', 'இல்ல', 'தவறு'],
      'kn-IN': ['ಇಲ್ಲ', 'ತಪ್ಪು'],
      'hi-IN': ['नहीं', 'नही', 'गलत'],
      'en-IN': ['no', 'nope', 'wrong', 'incorrect'],
    },
  },
  {
    type: 'REPEAT',
    phrases: {
      'ta-IN': ['மீண்டும் சொல்லுங்கள்', 'மீண்டும் சொல்லு', 'மறுபடியும் சொல்லுங்கள்'],
      'kn-IN': ['ಮತ್ತೊಮ್ಮೆ ಹೇಳಿ', 'ಪುನಃ ಹೇಳಿ'],
      'hi-IN': ['दोबारा बोलिए', 'दोबारा बोलो', 'फिर से बोलिए'],
      'en-IN': ['repeat', 'repeat question', 'say again', 'pardon'],
    },
  },
  {
    type: 'GO_BACK',
    phrases: {
      'ta-IN': ['பின்னால் செல்லுங்கள்', 'பின்னால் போ', 'முந்தைய கேள்வி'],
      'kn-IN': ['ಹಿಂದಕ್ಕೆ ಹೋಗಿ', 'ಹಿಂದೆ ಹೋಗಿ'],
      'hi-IN': ['पीछे जाइए', 'पीछे जाओ', 'वापस जाइए'],
      'en-IN': ['go back', 'previous', 'previous question'],
    },
  },
  {
    type: 'CHANGE_FIELD',
    targetFieldId: 'full_name',
    phrases: {
      'ta-IN': ['பெயரை மாற்றுங்கள்', 'பெயரை மாற்று'],
      'kn-IN': ['ಹೆಸರನ್ನು ಬದಲಾಯಿಸಿ', 'ಹೆಸರು ಬದಲಿಸಿ'],
      'hi-IN': ['नाम बदलें', 'नाम बदलो', 'मेरा नाम बदलें'],
      'en-IN': ['change my name', 'change name', 'edit my name'],
    },
  },
];

export function normalizeCommandText(text: string): string {
  return text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[.,!?;:"'()[\]{}।॥]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Recognizes explicit voice commands before treating speech as a form answer.
 * Checks the active language phrases as well as cross-language exact matches
 * so fallback-locale commands (e.g. English) are still understood cleanly.
 */
export function parseVoiceCommand(
  rawTranscript: string,
  language: SupportedLanguageCode,
): ParsedVoiceCommand | null {
  const normalized = normalizeCommandText(rawTranscript);
  if (!normalized) {
    return null;
  }

  // Prefer the active language first.
  for (const entry of COMMAND_PHRASES) {
    for (const phrase of entry.phrases[language]) {
      if (normalized === normalizeCommandText(phrase)) {
        return {
          type: entry.type,
          targetFieldId: entry.targetFieldId,
          matchedPhrase: phrase,
        };
      }
    }
  }

  // Also check all supported languages for exact whole-utterance command matches.
  for (const entry of COMMAND_PHRASES) {
    for (const langPhrases of Object.values(entry.phrases)) {
      for (const phrase of langPhrases) {
        if (normalized === normalizeCommandText(phrase)) {
          return {
            type: entry.type,
            targetFieldId: entry.targetFieldId,
            matchedPhrase: phrase,
          };
        }
      }
    }
  }

  return null;
}
