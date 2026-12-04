import React from 'react';
import { Img, interpolate, useCurrentFrame } from 'remotion';
import { resolveMediaSrc } from './media-utils';

interface HumanWatermarkProps {
  enabled?: boolean;
  brandName?: string;
  badgeText?: string;
  logoUrl?: string;
  totalFrames?: number;
}

export const HumanWatermark: React.FC<HumanWatermarkProps> = ({
  enabled = true,
  brandName = 'SITBAI',
  badgeText = 'Jaranwala',
  logoUrl = 'SITBAI.jpg',
  totalFrames = 2460,
}) => {
  const frame = useCurrentFrame();
  if (!enabled) return null;

  const fadeOutWindow = Math.min(200, Math.floor(totalFrames * 0.12));
  const fadeOutStart = Math.max(15, totalFrames - fadeOutWindow);
  const fadeOutEnd = Math.max(fadeOutStart + 10, totalFrames - 10);
  const opacity = interpolate(frame, [0, 15, fadeOutStart, fadeOutEnd], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (opacity <= 0.01) return null;

  return (
    <div
      style={{
        position: 'absolute',
        top: 28,
        left: 64,
        right: 64,
        zIndex: 40,
        opacity,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          backgroundColor: '#FFFFFF',
          border: '1.5px solid #E2E8F0',
          borderRadius: 999,
          padding: '6px 16px 6px 8px',
          boxShadow: '0 6px 18px rgba(15, 23, 42, 0.06)',
        }}
      >
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#F8FAFC',
          }}
        >
          <Img
            src={resolveMediaSrc(logoUrl)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <span
          style={{
            color: '#0F172A',
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 0.3,
          }}
        >
          {brandName}
        </span>
      </div>

      {badgeText ? (
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            borderRadius: 999,
            padding: '7px 16px',
            color: '#E2E8F0',
            fontSize: 15,
            fontWeight: 700,
            backdropFilter: 'blur(8px)',
          }}
        >
          {badgeText}
        </div>
      ) : null}
    </div>
  );
};
