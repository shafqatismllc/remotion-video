import React from 'react';
import { Interactive, AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { HookSceneSchema } from '../types/video-schema';
import { z } from 'zod';
import { MotionCard, MotionPill, WidgetIcon } from './MotionWidgets';
import { useResponsiveLayout } from './useResponsiveLayout';
import { WindowFrame } from './WindowFrame';

export type HookSceneProps = z.infer<typeof HookSceneSchema>;

export const Scene1Hook: React.FC<{ data?: Partial<HookSceneProps> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, maxContentWidth } = useResponsiveLayout();

  const durationFrames = data?.durationFrames ?? 245;
  const pills = data?.pills ?? [
    { icon: 'mapPin' as const, label: 'Jaranwala Walo!' },
    { icon: 'smartphone' as const, label: 'Mobile Se Earning' },
  ];
  const windowLabel = data?.windowLabel ?? 'Online Earning • Mobile & Laptop';
  const headline = data?.headline ?? 'Digital Skills Growth';
  const subheadline = data?.subheadline ?? '+100% Practical';
  const windowIcons = data?.windowIcons ?? ['smartphone', 'rocket', 'dollar'];
  const bottomCards = data?.bottomCards ?? [
    { icon: 'laptop', title: 'Digital Skills', subtitle: 'Practical Training' },
    { icon: 'dollar', title: 'Online Career', subtitle: 'Freelancing & E-Com' },
  ];

  const cardSpring = spring({ frame, fps, config: { damping: 14, stiffness: 115 } });
  const icon1Spring = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 12, stiffness: 140 } });
  const icon2Spring = spring({ frame: Math.max(0, frame - 34), fps, config: { damping: 12, stiffness: 140 } });
  const barProgress = interpolate(frame, [25, 110], [data?.progressStart ?? 0.15, data?.progressEnd ?? 1], {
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
        opacity: exitOpacity,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
        padding: stagePadding,
        zIndex: 10,
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, width: '100%', maxWidth: maxContentWidth }}>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
        {pills.map((p, idx) => (
          <MotionPill key={idx} icon={p.icon} label={p.label} delay={idx === 0 ? 6 : 52} />
        ))}
      </div>

      <div
        style={{
          scale: interpolate(cardSpring, [0, 1], [0.92, 1]),
          opacity: interpolate(cardSpring, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <WindowFrame label={windowLabel} width={560} height={560}>
          <div
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(155deg, #F8FAFC 0%, #ECFDF5 100%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 28,
              padding: 36,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
              <Interactive.Div
                name={`Icon Box 1: ${windowIcons[0]}`}
                style={{
                  width: 124,
                  height: 124,
                  borderRadius: 32,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #BBF7D0',
                  boxShadow: '0 16px 35px rgba(22, 163, 74, 0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  scale: interpolate(icon1Spring, [0, 1], [0.7, 1]),
                }}
              >
                <WidgetIcon name={windowIcons[0]} color="#16A34A" size={64} />
              </Interactive.Div>

              <Interactive.Div
                name={`Center Icon: ${windowIcons[1]}`}
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: '50%',
                  backgroundColor: '#16A34A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 10px 25px rgba(22, 163, 74, 0.35)',
                }}
              >
                <WidgetIcon name={windowIcons[1]} color="#FFFFFF" size={34} />
              </Interactive.Div>

              <Interactive.Div
                name={`Icon Box 2: ${windowIcons[2]}`}
                style={{
                  width: 124,
                  height: 124,
                  borderRadius: 32,
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #BBF7D0',
                  boxShadow: '0 16px 35px rgba(22, 163, 74, 0.16)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  scale: interpolate(icon2Spring, [0, 1], [0.7, 1]),
                }}
              >
                <WidgetIcon name={windowIcons[2]} color="#16A34A" size={64} />
              </Interactive.Div>
            </div>

            <div
              style={{
                width: '100%',
                backgroundColor: '#FFFFFF',
                border: '1.5px solid #E2E8F0',
                borderRadius: 24,
                padding: '22px 26px',
                boxShadow: '0 12px 30px rgba(15, 23, 42, 0.06)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 14,
                  gap: 12,
                }}
              >
                <span
                  style={{
                    color: '#0F172A',
                    fontSize: 20,
                    fontWeight: 800,
                  }}
                >
                  {headline}
                </span>
                <span
                  style={{
                    color: '#16A34A',
                    fontSize: 16,
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {subheadline}
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  gap: 14,
                  height: 92,
                }}
              >
                {[0.35, 0.52, 0.68, 0.84, 1.0].map((h, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${h * barProgress * 100}%`,
                      borderRadius: 12,
                      background:
                        i === 4
                          ? 'linear-gradient(180deg, #22C55E 0%, #15803D 100%)'
                          : 'linear-gradient(180deg, #86EFAC 0%, #22C55E 100%)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </WindowFrame>
      </div>

      <div style={{ display: 'flex', gap: 16, width: '100%', justifyContent: 'center' }}>
        {bottomCards.map((card, idx) => (
          <MotionCard
            key={`${card.title}-${idx}`}
            icon={card.icon}
            title={card.title}
            subtitle={card.subtitle}
            delay={96 + idx * 46}
          />
        ))}
      </div>
      </div>
    </AbsoluteFill>
  );
};
