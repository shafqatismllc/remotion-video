import React from 'react';
import { AbsoluteFill, Easing, Interactive, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { z } from 'zod';
import { PainPointsSceneSchema } from '../types/video-schema';
import { MotionPill, WidgetIcon } from './MotionWidgets';
import { useResponsiveLayout } from './useResponsiveLayout';

export type PainPointsSceneProps = z.infer<typeof PainPointsSceneSchema>;

const DEFAULT_PAIN_POINTS: PainPointsSceneProps['items'] = [
  { tag: 'CAREER', text: 'Nokri nahi mil rahi?', delay: 5, icon: 'Briefcase' },
  { tag: 'INCOME', text: 'Tankhwa se ghar ke kharchay pooray nahi ho rahe?', delay: 52, icon: 'Wallet' },
  { tag: 'BUSINESS', text: 'Karobar mein sales nahi barh rahi?', delay: 136, icon: 'TrendingUp' },
  { tag: 'FREELANCE', text: 'Ghar baithe apna kaam shuru karna chahte hain?', delay: 204, icon: 'Laptop' },
];

export const Scene2PainPoints: React.FC<{ data?: Partial<PainPointsSceneProps> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, maxContentWidth } = useResponsiveLayout();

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
        padding: stagePadding,
        zIndex: 10,
      }}
    >
      <MotionPill icon="clock" label={badgeLabel} delay={0} />

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: '100%', maxWidth: maxContentWidth }}>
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
            <Interactive.Div
              key={`${item.tag}-${idx}`}
              name={`Pain Card: ${item.tag}`}
              style={{
                opacity: op,
                translate: `${tx}px 0px`,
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
                <WidgetIcon name={item.icon} color="#DC2626" size={26} />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <Interactive.Span
                  name={`Tag: ${item.tag}`}
                  style={{
                    color: '#DC2626',
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: 1,
                    fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
                  }}
                >
                  {item.tag}
                </Interactive.Span>
                <Interactive.Span
                  name={`Pain Text: ${item.tag}`}
                  style={{
                    color: '#0F172A',
                    fontSize: 22,
                    fontWeight: 800,
                    lineHeight: 1.25,
                  }}
                >
                  {item.text}
                </Interactive.Span>
              </div>
            </Interactive.Div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
