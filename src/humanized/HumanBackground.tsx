import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, interpolate, useCurrentFrame } from 'remotion';
import { BackgroundStyle } from '../types/video-schema';
import { resolveMediaSrc } from './media-utils';

interface HumanBackgroundProps {
  totalFrames: number;
  backgroundColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  styleType?: BackgroundStyle;
  customMediaUrl?: string;
  customMediaType?: 'image' | 'video';
  blurPx?: number;
  overlayOpacity?: number;
}

const PARTICLE_SEEDS = Array.from({ length: 24 }).map((_, i) => ({
  x: (i * 43 + 17) % 100,
  y: (i * 67 + 11) % 100,
  size: 10 + (i % 5) * 12,
  speed: 0.4 + (i % 4) * 0.25,
  opacity: 0.14 + (i % 4) * 0.08,
}));

export const HumanBackground: React.FC<HumanBackgroundProps> = ({
  totalFrames,
  backgroundColor = '#031109',
  secondaryColor = '#072214',
  accentColor = '#52A631',
  styleType = 'techGrid',
  customMediaUrl = '',
  customMediaType = 'image',
  blurPx = 0,
  overlayOpacity = 0.45,
}) => {
  const frame = useCurrentFrame();
  const safeTotal = Math.max(1, totalFrames);

  const orb1Y = interpolate(frame, [0, safeTotal], [18, 36]);
  const orb2Y = interpolate(frame, [0, safeTotal], [78, 56]);
  const gridOffset = (frame * 0.8) % 80;
  const waveShift = (frame * 1.4) % 360;

  if (styleType === 'customMedia' && customMediaUrl) {
    return (
      <AbsoluteFill style={{ backgroundColor, overflow: 'hidden', zIndex: 0 }}>
        <div
          style={{
            position: 'absolute',
            inset: -20,
            filter: blurPx > 0 ? `blur(${blurPx}px)` : undefined,
            scale: blurPx > 0 ? 1.06 : 1,
          }}
        >
          {customMediaType === 'video' ? (
            <OffthreadVideo
              src={resolveMediaSrc(customMediaUrl)}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <Img
              src={resolveMediaSrc(customMediaUrl)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </div>
        <AbsoluteFill
          style={{
            backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})`,
          }}
        />
      </AbsoluteFill>
    );
  }

  if (styleType === 'auroraGradient') {
    const x1 = 25 + Math.sin(frame * 0.03) * 20;
    const x2 = 75 + Math.cos(frame * 0.025) * 20;
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x1}% 25%, ${accentColor}55 0%, transparent 55%), radial-gradient(circle at ${x2}% 75%, #38BDF844 0%, transparent 55%), linear-gradient(135deg, ${backgroundColor} 0%, ${secondaryColor} 100%)`,
          overflow: 'hidden',
          zIndex: 0,
        }}
      />
    );
  }

  if (styleType === 'neonWaves') {
    return (
      <AbsoluteFill
        style={{
          background: `linear-gradient(${120 + Math.sin(frame * 0.02) * 25}deg, ${backgroundColor} 0%, ${secondaryColor} 50%, ${accentColor}44 100%)`,
          overflow: 'hidden',
          zIndex: 0,
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: -200,
            backgroundImage: `repeating-linear-gradient(45deg, ${accentColor}1A 0px, ${accentColor}1A 2px, transparent 2px, transparent 48px)`,
            translate: `${waveShift % 48}px 0px`,
          }}
        />
      </AbsoluteFill>
    );
  }

  if (styleType === 'particles') {
    return (
      <AbsoluteFill
        style={{
          background: `linear-gradient(160deg, ${backgroundColor} 0%, ${secondaryColor} 100%)`,
          overflow: 'hidden',
          zIndex: 0,
        }}
      >
        {PARTICLE_SEEDS.map((p, idx) => {
          const py = (p.y - frame * p.speed * 0.18 + 120) % 110;
          const px = p.x + Math.sin(frame * 0.03 + idx) * 2.5;
          return (
            <div
              key={idx}
              style={{
                position: 'absolute',
                left: `${px}%`,
                top: `${py}%`,
                width: p.size,
                height: p.size,
                borderRadius: '50%',
                backgroundColor: accentColor,
                opacity: p.opacity,
                filter: 'blur(2px)',
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (styleType === 'radialPulse') {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at center, ${secondaryColor} 0%, ${backgroundColor} 80%)`,
          overflow: 'hidden',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 0,
        }}
      >
        {[0, 1, 2, 3].map((ring) => {
          const progress = ((frame * 0.012 + ring * 0.25) % 1);
          const size = 260 + progress * 1100;
          const opacity = (1 - progress) * 0.35;
          return (
            <div
              key={ring}
              style={{
                position: 'absolute',
                width: size,
                height: size,
                borderRadius: '50%',
                border: `2px solid ${accentColor}`,
                opacity,
              }}
            />
          );
        })}
      </AbsoluteFill>
    );
  }

  if (styleType === 'sunsetMesh') {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 20% 20%, #F9731644 0%, transparent 50%), radial-gradient(circle at 80% 80%, ${accentColor}55 0%, transparent 55%), linear-gradient(155deg, ${backgroundColor} 0%, ${secondaryColor} 100%)`,
          overflow: 'hidden',
          zIndex: 0,
        }}
      />
    );
  }

  if (styleType === 'minimalSolid') {
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at center, ${secondaryColor} 0%, ${backgroundColor} 100%)`,
          zIndex: 0,
        }}
      />
    );
  }

  // Default: 'techGrid'
  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${backgroundColor} 0%, ${secondaryColor} 50%, ${backgroundColor} 100%)`,
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -80,
          backgroundImage: `linear-gradient(${accentColor}16 1px, transparent 1px), linear-gradient(90deg, ${accentColor}16 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          translate: `0px ${gridOffset}px`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 820,
          height: 820,
          borderRadius: '50%',
          left: -180,
          top: `${orb1Y}%`,
          translate: '0px -50%',
          background: `radial-gradient(circle, ${accentColor}3D 0%, transparent 70%)`,
          filter: 'blur(20px)',
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: '50%',
          right: -140,
          top: `${orb2Y}%`,
          translate: '0px -50%',
          background: `radial-gradient(circle, ${accentColor}2E 0%, transparent 70%)`,
          filter: 'blur(24px)',
        }}
      />
    </AbsoluteFill>
  );
};
