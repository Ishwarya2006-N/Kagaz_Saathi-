export const PLATFORM_COLORS = {
  midnightIndigo: '#172B4D',
  peacockTeal: '#087E8B',
  saffron: '#E9A23B',
  pearlWhite: '#F8FAFC',
  leafGreen: '#43866D',
  charcoal: '#303846',
  white: '#FFFFFF',
  mutedSlate: '#525E6B',
  borderSubtle: '#CBD5E1',
} as const;

// Backwards-compatible alias for PDF generation and Civic components.
export const CIVIC_COLORS = {
  deepNavy: PLATFORM_COLORS.midnightIndigo,
  warmPaper: PLATFORM_COLORS.pearlWhite,
  marigold: PLATFORM_COLORS.saffron,
  leafGreen: PLATFORM_COLORS.leafGreen,
  charcoal: PLATFORM_COLORS.charcoal,
  white: PLATFORM_COLORS.white,
  mutedGrey: PLATFORM_COLORS.mutedSlate,
} as const;

export const CIVIC_TYPOGRAPHY = {
  headingClass: 'text-[30px] sm:text-[34px] font-bold leading-[1.2] tracking-tight',
  questionClass: 'text-[28px] sm:text-[32px] font-semibold leading-[1.25]',
  buttonClass: 'text-[20px] sm:text-[22px] font-semibold leading-[1.25]',
  bodyClass: 'text-[18px] leading-[1.55]',
} as const;
