export type SupportedLanguageCode = 'ta-IN' | 'kn-IN' | 'hi-IN' | 'en-IN';

export interface LanguageOption {
  code: SupportedLanguageCode;
  name: string;
  nativeName: string;
  shortLabel: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {
    code: 'ta-IN',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    shortLabel: 'TA',
  },
  {
    code: 'kn-IN',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    shortLabel: 'KN',
  },
  {
    code: 'hi-IN',
    name: 'Hindi',
    nativeName: 'हिंदी',
    shortLabel: 'HI',
  },
  {
    code: 'en-IN',
    name: 'English (India)',
    nativeName: 'English',
    shortLabel: 'EN',
  },
];
