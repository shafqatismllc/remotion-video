import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CaptionCue } from '../types/video-schema';

interface CaptionBarProps {
  enabled?: boolean;
  captions?: CaptionCue[];
  totalFrames?: number;
  highlightColor?: string;
  fontSize?: number;
  bottomOffset?: number;
  fontFamily?: string;
}

export const CaptionBar: React.FC<CaptionBarProps> = ({
  enabled = true,
  captions = [],
  totalFrames = 2460,
  highlightColor = '#86EFAC',
  fontSize = 30,
  bottomOffset = 28,
  fontFamily = "'DynaPuff', system-ui, sans-serif",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!enabled) return null;

  const t = frame / fps;
  const totalSec = totalFrames / fps;

  const active = captions.find((c) => t >= c.startSec && t <= c.endSec);
  if (!active || t > totalSec - 0.5) return null;

  const words = active.text.split(' ').filter(Boolean);
  if (words.length === 0) return null;

  const duration = Math.max(0.4, active.endSec - active.startSec);
  const progress = Math.min(1, Math.max(0, (t - active.startSec) / duration));
  const activeWordIdx = Math.min(words.length - 1, Math.floor(progress * words.length));

  return (
    <div
      style={{
        position: 'absolute',
        left: 44,
        right: 44,
        bottom: bottomOffset,
        zIndex: 50,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '8px 12px',
          maxWidth: '92%',
        }}
      >
        {words.map((word, idx) => {
          const isCurrent = idx === activeWordIdx;
          const isSpoken = idx <= activeWordIdx;
          const isHighlighted =
            active.highlight && active.highlight.toLowerCase().includes(word.toLowerCase().replace(/[^a-z0-9]/gi, ''));
          const wordSpring = spring({
            frame: Math.max(0, frame - Math.round(active.startSec * fps) - idx * 2),
            fps,
            config: { damping: 14, stiffness: 160 },
          });
          const scale = isCurrent ? 1.1 : interpolate(wordSpring, [0, 1], [0.92, 1]);

          return (
            <span
              key={`${active.id}-${idx}`}
              style={{
                fontFamily,
                fontSize,
                fontWeight: 800,
                lineHeight: 1.25,
                color:
                  isCurrent || isHighlighted
                    ? highlightColor
                    : isSpoken
                      ? '#FFFFFF'
                      : 'rgba(255,255,255,0.68)',
                textShadow:
                  '0 3px 12px rgba(0, 0, 0, 0.85), 0 1px 3px rgba(0, 0, 0, 0.95)',
                transform: `scale(${scale})`,
                transition: 'color 80ms linear',
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
