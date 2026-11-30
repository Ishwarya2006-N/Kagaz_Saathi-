export type AppScreen =
  | 'language'
  | 'welcome'
  | 'voice'
  | 'review'
  | 'completion';

export type VoicePhase = 'ready' | 'speaking' | 'listening' | 'thinking' | 'error';

export type InteractionMode = 'citizen' | 'helper';

export type AnswerActor = 'citizen' | 'helper';

export type PensionFormValues = Record<string, string>;
