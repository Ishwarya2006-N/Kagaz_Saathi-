import type { VoicePhase } from '../types/flow';

interface WaveformProps {
  phase: VoicePhase;
}

const BAR_HEIGHTS = [16, 28, 42, 30, 48, 36, 52, 36, 48, 30, 42, 28, 16];

export function Waveform({ phase }: WaveformProps) {
  const isListening = phase === 'listening';
  const isSpeaking = phase === 'speaking';
  const isThinking = phase === 'thinking';
  const isError = phase === 'error';

  const barColor = isListening
    ? 'bg-[#43866D]'
    : isSpeaking
      ? 'bg-[#172B4D]'
      : isThinking || isError
        ? 'bg-[#E9A23B]'
        : 'bg-[#525E6B]/50';

  return (
    <div
      className="flex h-16 items-center justify-center gap-2"
      aria-hidden="true"
    >
      {BAR_HEIGHTS.map((height, index) => (
        <span
          key={index}
          style={{
            height: `${height}px`,
            animationDelay: `${(index % 5) * 0.12}s`,
          }}
          className={`w-1.5 rounded-full transition-colors duration-200 ${barColor} ${
            isListening || isSpeaking ? 'waveform-bar-active' : 'opacity-70'
          }`}
        />
      ))}
    </div>
  );
}
