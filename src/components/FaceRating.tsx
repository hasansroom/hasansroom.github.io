import React, { useId, useMemo } from 'react';

interface FaceRatingProps {
  value: number;
  onChange: (value: number, label: string) => void;
  theme?: 'dark' | 'light';
}

export const FaceRating: React.FC<FaceRatingProps> = ({
  value,
  onChange,
  theme = 'dark',
}) => {
  const inputId = useId();

  // Normalize percent 0 to 100
  const min = 0;
  const max = 5;
  const percentRaw = ((value - min) / (max - min)) * 100;
  const percent = Math.max(0, Math.min(100, +percentRaw.toFixed(2)));

  // Calculate dynamic face & track hues (0 = red, 60 = amber, 120 = green)
  const maxHue = 120;
  const hueExtend = 30;
  const hue = Math.round((maxHue * percent) / 100);

  let hue2 = hue - hueExtend;
  if (hue2 < 0) hue2 += 360;

  // Keyframe delay: negative delay scrubs the paused CSS animation timeline
  const duration = 1;
  const delay = (-(duration * 0.99) * percent) / 100;

  // Emotion labels and emojis
  const emotions = useMemo(() => [
    { label: 'Critical / Frustrated', emoji: '😡' },
    { label: 'Needs Improvement', emoji: '🙁' },
    { label: 'Neutral / Straight', emoji: '😐' },
    { label: 'Good Experience', emoji: '🙂' },
    { label: 'Exceptional / Happy', emoji: '🤩' },
  ], []);

  const faceIndex = useMemo(() => {
    let idx = Math.floor((emotions.length * percent) / 100);
    if (idx >= emotions.length) idx = emotions.length - 1;
    return idx;
  }, [emotions.length, percent]);

  const currentEmotion = emotions[faceIndex];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    let idx = Math.floor((emotions.length * ((val - min) / (max - min)) * 100) / 100);
    if (idx >= emotions.length) idx = emotions.length - 1;
    onChange(val, `${emotions[idx].emoji} ${emotions[idx].label}`);
  };

  const isDark = theme === 'dark';

  return (
    <div
      className="w-full p-4 rounded-xl border border-white/60 dark:border-[var(--border)] bg-white/50 dark:bg-[var(--surface)]/80 backdrop-blur-md transition-all select-none shadow-xs"
      style={
        {
          '--face-hue1': hue,
          '--face-hue2': hue2,
          '--input-hue': hue,
          '--percent': `${percent}%`,
        } as React.CSSProperties
      }
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left side: Label & Live Status Badge */}
        <div className="text-center sm:text-left">
          <label
            htmlFor={inputId}
            className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-800 dark:text-[#ECEAF4] mb-1"
          >
            How was your experience?
          </label>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <span
              className="inline-block w-2.5 h-2.5 rounded-full transition-colors duration-300"
              style={{ backgroundColor: `hsl(${hue}, 90%, 50%)` }}
            />
            <span
              className="text-xs font-mono font-semibold transition-colors duration-200 inline-flex items-center gap-1.5"
              style={{ color: `hsl(${hue}, 90%, ${isDark ? '65%' : '40%'})` }}
            >
              <span className="text-sm leading-none" role="img" aria-hidden="true">
                {currentEmotion.emoji}
              </span>
              <span>
                {currentEmotion.label} ({value.toFixed(1)} / 5.0)
              </span>
            </span>
          </div>
        </div>

        {/* Right side: Animated Face & Scrub Slider */}
        <div className="flex items-center gap-5">
          {/* Animated SVG/CSS Expression Face */}
          <div
            className="fr__face shrink-0"
            role="img"
            aria-label={`${currentEmotion.emoji} ${currentEmotion.label} (${value} out of 5)`}
            style={
              {
                '--face-hue1': hue,
                '--face-hue2': hue2,
                '--delay-right': `${delay}s`,
                '--delay-left': `${delay}s`,
                '--delay-mouth-lower': `${delay}s`,
                '--delay-mouth-upper': `${delay}s`,
              } as React.CSSProperties
            }
          >
            <div
              className="fr__face-right-eye"
              data-right
              style={{ animationDelay: `${delay}s` }}
            />
            <div
              className="fr__face-left-eye"
              data-left
              style={{ animationDelay: `${delay}s` }}
            />
            <div
              className="fr__face-mouth-lower"
              data-mouth-lower
              style={{ animationDelay: `${delay}s` }}
            />
            <div
              className="fr__face-mouth-upper"
              data-mouth-upper
              style={{ animationDelay: `${delay}s` }}
            />
          </div>

          {/* Interactive Range Slider */}
          <div className="w-32 sm:w-36">
            <input
              id={inputId}
              type="range"
              min="0"
              max="5"
              step="0.1"
              value={value}
              onChange={handleInputChange}
              className="fr__input"
              aria-label="Rate your experience slider"
            />
            <div className="flex justify-between text-[9px] font-mono text-slate-400 dark:text-[var(--muted)] mt-1 px-0.5">
              <span>0.0</span>
              <span>2.5</span>
              <span>5.0</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
