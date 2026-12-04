import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';
import {
  AudioWaveformSceneSchema,
  BeforeAfterSceneSchema,
  DeviceMockupSceneSchema,
  KineticTitleSceneSchema,
  SplitVideoTextSceneSchema,
  StatsCounterSceneSchema,
  TestimonialSceneSchema,
} from '../types/video-schema';
import {
  AnimatedCounter,
  AudioWaveform,
  FloatingBox,
  GradientText,
  KineticWordPop,
  ProgressRing,
  TypewriterText,
} from './AdvancedEffects';
import { DeviceMockup } from './DeviceMockup';
import { resolveMediaSrc } from './media-utils';
import { MotionPill, MotionTag, WidgetIcon } from './MotionWidgets';
import { useResponsiveLayout } from './useResponsiveLayout';
import { WindowFrame } from './WindowFrame';

export const SceneKineticTitle: React.FC<{ data: z.infer<typeof KineticTitleSceneSchema> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [Math.max(10, data.durationFrames - 15), data.durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const ctaSpring = spring({ frame: Math.max(0, frame - 32), fps, config: { damping: 12, stiffness: 130 } });

  return (
    <AbsoluteFill
      style={{
        opacity: enter * exit,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 24,
        padding: '90px 64px',
        zIndex: 10,
      }}
    >
      <MotionPill icon="sparkles" label={data.badgeText} delay={2} />
      {data.tags && data.tags.length > 0 && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center' }}>
          {data.tags.map((tag, idx) => (
            <MotionTag key={`${tag}-${idx}`} label={tag} delay={6 + idx * 4} />
          ))}
        </div>
      )}
      <KineticWordPop text={data.headline} highlightWord={data.highlightWord} delay={8} fontSize={64} />
      <Interactive.Div name="Subtitle" style={{ maxWidth: 780, textAlign: 'center' }}>
        <TypewriterText text={data.subtitle} delay={22} fontSize={26} />
      </Interactive.Div>
      <FloatingBox>
        <Interactive.Div
          name={`CTA: ${data.ctaText}`}
          style={{
            scale: interpolate(ctaSpring, [0, 1], [0.8, 1]),
            opacity: interpolate(ctaSpring, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
            backgroundColor: '#16A34A',
            color: '#FFFFFF',
            fontSize: 26,
            fontWeight: 800,
            padding: '16px 40px',
            borderRadius: 999,
            boxShadow: '0 14px 35px rgba(22, 163, 74, 0.4)',
          }}
        >
          {data.ctaText}
        </Interactive.Div>
      </FloatingBox>
    </AbsoluteFill>
  );
};

export const SceneStatsCounter: React.FC<{ data: z.infer<typeof StatsCounterSceneSchema> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, maxContentWidth } = useResponsiveLayout();
  const enter = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [Math.max(10, data.durationFrames - 15), data.durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: enter * exit,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 24,
        padding: stagePadding,
        zIndex: 10,
      }}
    >
      <MotionPill icon="rocket" label={data.pillLabel} delay={0} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18, width: '100%', maxWidth: maxContentWidth }}>
        {data.stats.map((stat, idx) => {
          const p = spring({ frame: Math.max(0, frame - idx * 14), fps, config: { damping: 14, stiffness: 130 } });
          return (
            <Interactive.Div
              key={`${stat.label}-${idx}`}
              name={`Stat Card: ${stat.label}`}
              style={{
                opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
                translate: `0px ${interpolate(p, [0, 1], [24, 0])}px`,
                backgroundColor: '#FFFFFF',
                borderRadius: 24,
                padding: '22px 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 16px 36px rgba(0,0,0,0.26)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    backgroundColor: '#DCFCE7',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <WidgetIcon name={stat.icon} color="#16A34A" size={30} />
                </div>
                <span style={{ color: '#0F172A', fontSize: 26, fontWeight: 800 }}>{stat.label}</span>
              </div>
              <AnimatedCounter
                targetValue={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                delay={idx * 14 + 6}
                fontSize={44}
              />
            </Interactive.Div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const SceneBeforeAfter: React.FC<{ data: z.infer<typeof BeforeAfterSceneSchema> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, isPortrait, maxContentWidth } = useResponsiveLayout();
  const enter = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [Math.max(10, data.durationFrames - 15), data.durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const leftP = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 14, stiffness: 120 } });
  const rightP = spring({ frame: Math.max(0, frame - 20), fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill
      style={{
        opacity: enter * exit,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 24,
        padding: stagePadding,
        zIndex: 10,
      }}
    >
      <MotionPill icon="sparkles" label={data.pillLabel} delay={0} />
      <div
        style={{
          display: 'flex',
          flexDirection: isPortrait ? 'column' : 'row',
          gap: 22,
          width: '100%',
          maxWidth: maxContentWidth,
        }}
      >
        <Interactive.Div
          name={`Before Card: ${data.beforeTitle}`}
          style={{
            flex: 1,
            backgroundColor: '#FEF2F2',
            border: '2px solid #FECACA',
            borderRadius: 26,
            padding: 28,
            translate: `${interpolate(leftP, [0, 1], [-40, 0])}px 0px`,
            opacity: interpolate(leftP, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ color: '#DC2626', fontSize: 28, fontWeight: 900, marginBottom: 18 }}>
            ✕ {data.beforeTitle}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {data.beforePoints.map((pt, i) => (
              <div key={i} style={{ color: '#7F1D1D', fontSize: 21, fontWeight: 700, lineHeight: 1.35 }}>
                • {pt}
              </div>
            ))}
          </div>
        </Interactive.Div>

        <Interactive.Div
          name={`After Card: ${data.afterTitle}`}
          style={{
            flex: 1,
            backgroundColor: '#ECFDF5',
            border: '2px solid #86EFAC',
            borderRadius: 26,
            padding: 28,
            translate: `${interpolate(rightP, [0, 1], [40, 0])}px 0px`,
            opacity: interpolate(rightP, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
          }}
        >
          <div style={{ color: '#16A34A', fontSize: 28, fontWeight: 900, marginBottom: 18 }}>
            ✓ {data.afterTitle}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {data.afterPoints.map((pt, i) => (
              <div key={i} style={{ color: '#14532D', fontSize: 21, fontWeight: 700, lineHeight: 1.35 }}>
                • {pt}
              </div>
            ))}
          </div>
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};

export const SceneTestimonial: React.FC<{ data: z.infer<typeof TestimonialSceneSchema> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, maxContentWidth } = useResponsiveLayout();
  const enter = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [Math.max(10, data.durationFrames - 15), data.durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cardP = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

  return (
    <AbsoluteFill
      style={{
        opacity: enter * exit,
        justifyContent: 'center',
        alignItems: 'center',
        padding: stagePadding,
        zIndex: 10,
      }}
    >
      <Interactive.Div
        name={`Testimonial: ${data.authorName}`}
        style={{
          width: '100%',
          maxWidth: maxContentWidth,
          backgroundColor: '#FFFFFF',
          borderRadius: 32,
          padding: '42px 38px',
          boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 22,
          scale: interpolate(cardP, [0, 1], [0.9, 1]),
        }}
      >
        <div style={{ display: 'flex', gap: 8, fontSize: 34, color: '#F59E0B' }}>
          {Array.from({ length: data.stars }).map((_, i) => (
            <span key={i}>★</span>
          ))}
        </div>
        <Interactive.P
          name="Quote"
          style={{ color: '#0F172A', fontSize: 30, fontWeight: 800, lineHeight: 1.35, margin: 0 }}
        >
          &ldquo;{data.quote}&rdquo;
        </Interactive.P>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 8 }}>
          <Img
            src={resolveMediaSrc(data.avatarUrl)}
            style={{ width: 68, height: 68, borderRadius: '50%', objectFit: 'cover', border: '3px solid #22C55E' }}
          />
          <div style={{ textAlign: 'left' }}>
            <Interactive.Div name="Author Name" style={{ color: '#0F172A', fontSize: 22, fontWeight: 800 }}>
              {data.authorName}
            </Interactive.Div>
            <Interactive.Div name="Author Role" style={{ color: '#16A34A', fontSize: 17, fontWeight: 700 }}>
              {data.authorRole}
            </Interactive.Div>
          </div>
        </div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};

export const SceneSplitVideoText: React.FC<{ data: z.infer<typeof SplitVideoTextSceneSchema> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, isPortrait, isLandscape } = useResponsiveLayout();
  const enter = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [Math.max(10, data.durationFrames - 15), data.durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: enter * exit,
        flexDirection: isPortrait ? 'column' : 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 28,
        padding: stagePadding,
        zIndex: 10,
      }}
    >
      <WindowFrame
        label={data.windowLabel}
        width={isPortrait ? 560 : isLandscape ? 540 : 440}
        height={isPortrait ? 640 : isLandscape ? 640 : 580}
      >
        {data.mediaType === 'video' ? (
          <OffthreadVideo
            src={resolveMediaSrc(data.mediaUrl)}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <Img src={resolveMediaSrc(data.mediaUrl)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        )}
      </WindowFrame>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Interactive.Div name={`Split Title: ${data.title}`} style={{ color: '#FFFFFF', fontSize: 34, fontWeight: 900, lineHeight: 1.2 }}>
          {data.title}
        </Interactive.Div>
        {data.bullets.map((b, idx) => {
          const p = spring({ frame: Math.max(0, frame - 10 - idx * 12), fps, config: { damping: 14, stiffness: 130 } });
          return (
            <Interactive.Div
              key={idx}
              name={`Bullet ${idx + 1}: ${b}`}
              style={{
                opacity: interpolate(p, [0, 0.4], [0, 1], { extrapolateRight: 'clamp' }),
                translate: `${interpolate(p, [0, 1], [30, 0])}px 0px`,
                backgroundColor: '#FFFFFF',
                borderRadius: 18,
                padding: '14px 18px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                color: '#0F172A',
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              <WidgetIcon name="check" color="#16A34A" size={24} />
              <span>{b}</span>
            </Interactive.Div>
          );
        })}
        <MotionPill icon="rocket" label={data.ctaLabel} delay={45} />
      </div>
    </AbsoluteFill>
  );
};

export const SceneDeviceMockup: React.FC<{ data: z.infer<typeof DeviceMockupSceneSchema> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, isPortrait } = useResponsiveLayout();
  const enter = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [Math.max(10, data.durationFrames - 15), data.durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const p = spring({ frame, fps, config: { damping: 14, stiffness: 125 } });
  const stackVertical = data.deviceType === 'macbook' || isPortrait;

  return (
    <AbsoluteFill
      style={{
        opacity: enter * exit,
        flexDirection: stackVertical ? 'column' : 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32,
        padding: stagePadding,
        zIndex: 10,
      }}
    >
      <div style={{ scale: interpolate(p, [0, 1], [0.9, 1]) }}>
        <DeviceMockup deviceType={data.deviceType} label={data.headline}>
          {data.mediaType === 'video' ? (
            <OffthreadVideo
              src={resolveMediaSrc(data.mediaUrl)}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <Img src={resolveMediaSrc(data.mediaUrl)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          )}
        </DeviceMockup>
      </div>

      <div
        style={{
          flex: stackVertical ? undefined : 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: stackVertical ? 'center' : 'flex-start',
          textAlign: stackVertical ? 'center' : 'left',
          gap: 18,
        }}
      >
        <MotionPill icon="Smartphone" label={data.pillLabel} delay={4} />
        <GradientText text={data.headline} fontSize={40} />
        <Interactive.Div name="Device Subheadline" style={{ color: '#CBD5E1', fontSize: 22, fontWeight: 600 }}>
          {data.subheadline}
        </Interactive.Div>
        <ProgressRing percent={data.progressPercent} label={data.progressLabel} delay={12} />
      </div>
    </AbsoluteFill>
  );
};

export const SceneAudioWaveform: React.FC<{ data: z.infer<typeof AudioWaveformSceneSchema> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const exit = interpolate(frame, [Math.max(10, data.durationFrames - 15), data.durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        opacity: enter * exit,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 28,
        padding: '90px 56px',
        zIndex: 10,
      }}
    >
      <MotionPill icon="Mic" label={data.badgeText} delay={2} />
      <GradientText text={data.headline} fontSize={54} />
      <AudioWaveform barCount={data.barCount} height={130} />
      <Interactive.Div
        name={`Speaker: ${data.speakerName}`}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          backgroundColor: 'rgba(255,255,255,0.08)',
          border: '1px solid rgba(255,255,255,0.16)',
          borderRadius: 999,
          padding: '10px 22px 10px 10px',
        }}
      >
        <Img
          src={resolveMediaSrc(data.avatarUrl)}
          style={{ width: 52, height: 52, borderRadius: '50%', objectFit: 'cover' }}
        />
        <div>
          <div style={{ color: '#FFFFFF', fontSize: 20, fontWeight: 800 }}>{data.speakerName}</div>
          <div style={{ color: '#86EFAC', fontSize: 15, fontWeight: 600 }}>{data.speakerRole}</div>
        </div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};
