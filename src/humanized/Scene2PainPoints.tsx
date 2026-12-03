import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { PainPointsSceneSchema } from '../types/video-schema';
import { MotionPill } from './MotionWidgets';

export type PainPointsSceneProps = z.infer<typeof PainPointsSceneSchema>;

const DEFAULT_PAIN_POINTS: PainPointsSceneProps['items'] = [
  { tag: 'CAREER', text: 'Nokri nahi mil rahi?', delay: 5, icon: 'briefcase' },
  { tag: 'INCOME', text: 'Tankhwa se ghar ke kharchay pooray nahi ho rahe?', delay: 52, icon: 'wallet' },
  { tag: 'BUSINESS', text: 'Karobar mein sales nahi barh rahi?', delay: 136, icon: 'chart' },
  { tag: 'FREELANCE', text: 'Ghar baithe apna kaam shuru karna chahte hain?', delay: 204, icon: 'laptop' },
];

const PainIcon: React.FC<{ type: string }> = ({ type }) => {
  const stroke = '#DC2626';
  if (type === 'briefcase') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
      </svg>
    );
  }
  if (type === 'wallet') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
        <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
        <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
      </svg>
    );
  }
  if (type === 'chart') {
    return (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    );
  }
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </svg>
  );
};

export const Scene2PainPoints: React.FC<{ data?: Partial<PainPointsSceneProps> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const durationFrames = data?.durationFrames ?? 390;
  const badgeLabel = data?.badgeLabel ?? 'Kya Aap Bhi Pareshan Hain?';
  const items = data?.items?.length ? data.items : DEFAULT_PAIN_POINTS;

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const exitOpacity = interpolate(frame, [Math.max(10, durationFrames - 15), durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 18,
        padding: '90px 56px 50px 56px',
        zIndex: 10,
      }}
    >
      <MotionPill icon="clock" label={badgeLabel} delay={0} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%' }}>
        {items.map((item, idx) => {
          const itemDelay = item.delay ?? idx * 45;
          const p = spring({
            frame: Math.max(0, frame - itemDelay),
            fps,
            config: { damping: 14, stiffness: 130 },
          });
          const tx = interpolate(p, [0, 1], [-40, 0]);
          const op = interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' });

          return (
            <div
              key={`${item.tag}-${idx}`}
              style={{
                opacity: op,
                transform: `translateX(${tx}px)`,
                backgroundColor: '#FFFFFF',
                border: '1.5px solid #E2E8F0',
                borderRadius: 22,
                padding: '18px 24px',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
                boxShadow: '0 14px 32px rgba(0, 0, 0, 0.24)',
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  backgroundColor: '#FEF2F2',
                  border: '1.5px solid #FECACA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <PainIcon type={item.icon} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span
                  style={{
                    color: '#DC2626',
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1,
                    fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
                  }}
                >
                  {item.tag}
                </span>
                <span
                  style={{
                    color: '#0F172A',
                    fontSize: 22,
                    fontWeight: 800,
                    lineHeight: 1.25,
                  }}
                >
                  {item.text}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
