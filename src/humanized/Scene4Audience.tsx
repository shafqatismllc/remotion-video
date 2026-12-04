import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';
import { AudienceSceneSchema } from '../types/video-schema';
import { resolveMediaSrc } from './media-utils';
import { MotionCard } from './MotionWidgets';
import { useResponsiveLayout } from './useResponsiveLayout';
import { WindowFrame } from './WindowFrame';

export type AudienceSceneProps = z.infer<typeof AudienceSceneSchema>;

const DEFAULT_SLIDES: AudienceSceneProps['slides'] = [
  { label: 'Students', sub: 'Parhai ke saath digital skill', icon: 'award', img: 'media/el-1-student.png' },
  { label: 'Job Holders', sub: 'Extra income & career growth', icon: 'dollar', img: 'media/el-2-job.png' },
  { label: 'Job Seekers', sub: 'High-demand market skills', icon: 'rocket', img: 'media/el-3-search.png' },
  { label: 'Business Owners', sub: 'Online sales & brand scaling', icon: 'sparkles', img: 'media/el-4-business.png' },
  { label: 'Home Earners', sub: 'Ghar baithe apna online kaam', icon: 'laptop', img: 'media/el-5-home.png' },
];

export const Scene4Audience: React.FC<{ data?: Partial<AudienceSceneProps> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, squareMediaSize } = useResponsiveLayout();

  const durationFrames = data?.durationFrames ?? 335;
  const slides = data?.slides?.length ? data.slides : DEFAULT_SLIDES;
  const perSlide = Math.max(15, Math.floor(durationFrames / slides.length));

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

  const idx = Math.min(slides.length - 1, Math.floor(frame / perSlide));
  const active = slides[idx];
  const slideStart = idx * perSlide;
  const localFrame = Math.max(0, frame - slideStart);
  const p = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 135 } });

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
        padding: stagePadding,
        zIndex: 10,
      }}
    >
      <div
        style={{
          scale: interpolate(p, [0, 1], [0.94, 1]),
          opacity: interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <WindowFrame label={`SITBAI • ${active.label}`} width={squareMediaSize} height={squareMediaSize}>
          <Img
            src={resolveMediaSrc(active.img)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </WindowFrame>
      </div>

      <MotionCard
        key={`${active.label}-${idx}`}
        icon={active.icon}
        title={active.label}
        subtitle={active.sub}
        delay={slideStart}
      />
    </AbsoluteFill>
  );
};
