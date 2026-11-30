import { AlertCircle, Loader2, Mic, Square, Volume2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { VoicePhase } from '../types/flow';

interface MicButtonProps {
  phase: VoicePhase;
  onClick: () => void;
  disabled?: boolean;
}

export function MicButton({ phase, onClick, disabled = false }: MicButtonProps) {
  const { t } = useLanguage();

  const stateConfig: Record<
    VoicePhase,
    { label: string; subStateLabel: string; buttonClass: string }
  > = {
    ready: {
      label: t.tapToSpeakLabel,
      subStateLabel: t.micStateReady,
      buttonClass:
        'bg-[#172B4D] text-[#FFFFFF] hover:bg-[#172B4D]/92 border-2 border-[#172B4D]',
    },
    listening: {
      label: t.stopListeningLabel,
      subStateLabel: t.micStateListening,
      buttonClass:
        'bg-[#43866D] text-[#FFFFFF] hover:bg-[#43866D]/92 border-2 border-[#43866D]',
    },
    thinking: {
      label: t.voiceThinkingLabel,
      subStateLabel: t.micStateThinking,
      buttonClass:
        'bg-[#E9A23B] text-[#172B4D] border-2 border-[#E9A23B]',
    },
    speaking: {
      label: t.tapToInterruptAndSpeakLabel,
      subStateLabel: t.micStateSpeaking,
      buttonClass:
        'bg-[#172B4D] text-[#FFFFFF] hover:bg-[#172B4D]/92 border-2 border-[#E9A23B]',
    },
    error: {
      label: t.micRetryLabel,
      subStateLabel: t.micStateError,
      buttonClass:
        'bg-[#FFFFFF] text-[#172B4D] hover:bg-[#F8FAFC] border-2 border-[#E9A23B]',
    },
  };

  const current = stateConfig[phase];

  function renderIcon() {
    if (phase === 'listening') {
      return <Square className="h-6 w-6 shrink-0" aria-hidden="true" />;
    }
    if (phase === 'thinking') {
      return (
        <Loader2 className="h-6 w-6 shrink-0 animate-spin" aria-hidden="true" />
      );
    }
    if (phase === 'speaking') {
      return <Volume2 className="h-7 w-7 shrink-0" aria-hidden="true" />;
    }
    if (phase === 'error') {
      return (
        <AlertCircle
          className="h-7 w-7 shrink-0 text-[#E9A23B]"
          aria-hidden="true"
        />
      );
    }
    return <Mic className="h-7 w-7 shrink-0" aria-hidden="true" />;
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled || phase === 'thinking'}
      aria-pressed={phase === 'listening'}
      aria-label={`${current.subStateLabel}: ${current.label}`}
      className={`flex min-h-[76px] w-full items-center justify-center gap-3 rounded-xl px-6 py-4 text-[22px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#172B4D] disabled:cursor-not-allowed disabled:opacity-75 ${current.buttonClass}`}
    >
      {renderIcon()}
      <span>{current.label}</span>
    </button>
  );
}
