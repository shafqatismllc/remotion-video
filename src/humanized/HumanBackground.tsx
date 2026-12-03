import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';

interface HumanBackgroundProps {
  totalFrames: number;
  backgroundColor?: string;
  accentColor?: string;
}

export const HumanBackground: React.FC<HumanBackgroundProps> = ({
  totalFrames,
  backgroundColor = '#031109',
  accentColor = '#52A631',
}) => {
  const frame = useCurrentFrame();

  const orb1Y = interpolate(frame, [0, Math.max(1, totalFrames)], [18, 32]);
  const orb2Y = interpolate(frame, [0, Math.max(1, totalFrames)], [78, 62]);
  const gridOffset = (frame * 0.8) % 80;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(160deg, ${backgroundColor} 0%, #072214 50%, ${backgroundColor} 100%)`,
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      {/* Subtle moving tech grid */}
      <div
        style={{
          position: 'absolute',
          inset: -80,
          backgroundImage:
            'linear-gradient(rgba(82, 166, 49, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(82, 166, 49, 0.08) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          transform: `translateY(${gridOffset}px)`,
        }}
      />

      {/* Top glowing orb */}
      <div
        style={{
          position: 'absolute',
          width: 820,
          height: 820,
          borderRadius: '50%',
          left: -180,
          top: `${orb1Y}%`,
          transform: 'translateY(-50%)',
          background: `radial-gradient(circle, ${accentColor}3D 0%, transparent 70%)`,
          filter: 'blur(20px)',
        }}
      />

      {/* Bottom glowing orb */}
      <div
        style={{
          position: 'absolute',
          width: 720,
          height: 720,
          borderRadius: '50%',
          right: -140,
          top: `${orb2Y}%`,
          transform: 'translateY(-50%)',
          background: `radial-gradient(circle, ${accentColor}2E 0%, transparent 70%)`,
          filter: 'blur(24px)',
        }}
      />
    </AbsoluteFill>
  );
};
