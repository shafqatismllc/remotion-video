import React from 'react';
import { Easing, Interactive, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

/** Smoothly counts up from 0 to targetValue with optional prefix/suffix */
export const AnimatedCounter: React.FC<{
  targetValue: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
  durationFrames?: number;
  color?: string;
  fontSize?: number;
}> = ({
  targetValue,
  prefix = '',
  suffix = '',
  delay = 0,
  durationFrames = 45,
  color = '#16A34A',
  fontSize = 48,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = Math.max(0, frame - delay);
  const progress = interpolate(localFrame, [0, Math.max(1, durationFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const pop = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 130 } });

  const current = Math.round(targetValue * progress);

  return (
    <span
      style={{
        color,
        fontSize,
        fontWeight: 900,
        display: 'inline-block',
        scale: interpolate(pop, [0, 1], [0.85, 1]),
      }}
    >
      {prefix}
      {current.toLocaleString()}
      {suffix}
    </span>
  );
};

/** Reveals text character-by-character like a live typewriter */
export const TypewriterText: React.FC<{
  text: string;
  delay?: number;
  charsPerFrame?: number;
  color?: string;
  fontSize?: number;
}> = ({ text, delay = 0, charsPerFrame = 0.85, color = '#E2E8F0', fontSize = 24 }) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - delay);
  const visibleCount = Math.min(text.length, Math.floor(localFrame * charsPerFrame));
  const showCursor = visibleCount < text.length && Math.floor(frame / 10) % 2 === 0;

  return (
    <span style={{ color, fontSize, fontWeight: 600, lineHeight: 1.4 }}>
      {text.slice(0, visibleCount)}
      {showCursor ? <span style={{ color: '#22C55E' }}>|</span> : null}
    </span>
  );
};

/** Staggered word-by-word kinetic spring pop-in */
export const KineticWordPop: React.FC<{
  text: string;
  delay?: number;
  staggerFrames?: number;
  fontSize?: number;
  color?: string;
  accentColor?: string;
  highlightWord?: string;
}> = ({
  text,
  delay = 0,
  staggerFrames = 4,
  fontSize = 56,
  color = '#FFFFFF',
  accentColor = '#4ADE80',
  highlightWord = '',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ').filter(Boolean);

  return (
    <Interactive.Div
      name={`Headline: ${text}`}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '10px 16px',
        textAlign: 'center',
      }}
    >
      {words.map((word, idx) => {
        const start = delay + idx * staggerFrames;
        const p = spring({
          frame: Math.max(0, frame - start),
          fps,
          config: { damping: 12, stiffness: 150 },
        });
        const ty = interpolate(p, [0, 1], [28, 0]);
        const op = interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' });
        const isHighlighted =
          highlightWord &&
          word.toLowerCase().replace(/[^a-z0-9]/gi, '') ===
            highlightWord.toLowerCase().replace(/[^a-z0-9]/gi, '');

        return (
          <span
            key={`${word}-${idx}`}
            style={{
              fontSize,
              fontWeight: 900,
              lineHeight: 1.15,
              color: isHighlighted ? accentColor : color,
              opacity: op,
              translate: `0px ${ty}px`,
              scale: interpolate(p, [0, 1], [0.85, 1]),
              textShadow: '0 8px 24px rgba(0, 0, 0, 0.45)',
              display: 'inline-block',
            }}
          >
            {word}
          </span>
        );
      })}
    </Interactive.Div>
  );
};

/** Gentle floating animation wrapper */
export const FloatingBox: React.FC<{
  children: React.ReactNode;
  amplitude?: number;
  speed?: number;
}> = ({ children, amplitude = 6, speed = 0.08 }) => {
  const frame = useCurrentFrame();
  const y = Math.sin(frame * speed) * amplitude;
  return <div style={{ translate: `0px ${y}px` }}>{children}</div>;
};

/** Animated linear-gradient headline text */
export const GradientText: React.FC<{
  text: string;
  fontSize?: number;
  fromColor?: string;
  toColor?: string;
}> = ({ text, fontSize = 52, fromColor = '#4ADE80', toColor = '#38BDF8' }) => {
  const frame = useCurrentFrame();
  const shift = (frame * 2) % 200;
  return (
    <Interactive.Div
      name={`Gradient Text: ${text}`}
      style={{
        fontSize,
        fontWeight: 900,
        lineHeight: 1.15,
        backgroundImage: `linear-gradient(120deg, ${fromColor}, ${toColor}, ${fromColor})`,
        backgroundSize: '200% 200%',
        backgroundPosition: `${shift}% 50%`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        textAlign: 'center',
      }}
    >
      {text}
    </Interactive.Div>
  );
};

/** Animated SVG circular progress ring (0% -> targetPercent%) */
export const ProgressRing: React.FC<{
  percent: number;
  label?: string;
  size?: number;
  strokeWidth?: number;
  accentColor?: string;
  delay?: number;
}> = ({
  percent,
  label = 'Success',
  size = 136,
  strokeWidth = 12,
  accentColor = '#22C55E',
  delay = 8,
}) => {
  const frame = useCurrentFrame();
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = interpolate(
    Math.max(0, frame - delay),
    [0, 40],
    [0, Math.min(100, Math.max(0, percent)) / 100],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const dashOffset = circumference * (1 - progress);

  return (
    <Interactive.Div
      name={`Progress Ring: ${label}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
      }}
    >
      <div style={{ position: 'relative', width: size, height: size }}>
        <svg width={size} height={size} style={{ rotate: '-90deg' }}>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.14)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={accentColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </svg>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: 28,
            fontWeight: 900,
          }}
        >
          {Math.round(progress * 100)}%
        </div>
      </div>
      {label ? <span style={{ color: '#CBD5E1', fontSize: 16, fontWeight: 700 }}>{label}</span> : null}
    </Interactive.Div>
  );
};

/** Multi-bar animated audio visualizer */
export const AudioWaveform: React.FC<{
  barCount?: number;
  height?: number;
  accentColor?: string;
}> = ({ barCount = 28, height = 110, accentColor = '#4ADE80' }) => {
  const frame = useCurrentFrame();

  return (
    <Interactive.Div
      name="Audio Waveform"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        height,
        padding: '0 16px',
      }}
    >
      {Array.from({ length: barCount }).map((_, idx) => {
        const wave =
          0.25 +
          0.45 * Math.abs(Math.sin(frame * 0.22 + idx * 0.55)) +
          0.3 * Math.abs(Math.cos(frame * 0.14 - idx * 0.35));
        const barH = Math.max(14, Math.min(height, Math.round(wave * height)));
        return (
          <div
            key={idx}
            style={{
              width: 10,
              height: barH,
              borderRadius: 999,
              background: `linear-gradient(180deg, ${accentColor} 0%, #15803D 100%)`,
              boxShadow: `0 0 12px ${accentColor}44`,
            }}
          />
        );
      })}
    </Interactive.Div>
  );
};
