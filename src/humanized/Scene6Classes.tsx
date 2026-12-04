import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';
import { ClassesSceneSchema } from '../types/video-schema';
import { resolveMediaSrc } from './media-utils';
import { MotionCard } from './MotionWidgets';
import { useResponsiveLayout } from './useResponsiveLayout';
import { WindowFrame } from './WindowFrame';

export type ClassesSceneProps = z.infer<typeof ClassesSceneSchema>;

const DEFAULT_CLIPS: ClassesSceneProps['clips'] = [
  {
    src: 'media/class-male-2.mp4',
    type: 'video',
    label: 'Male Batch • Live Lab',
    title: 'Practical Training',
    sub: 'Real Projects Par Kaam Karein',
    icon: 'laptop',
  },
  {
    src: 'media/class-female.mp4',
    type: 'video',
    label: 'Female Batch • Live Lab',
    title: 'Physical & Online Classes',
    sub: 'Flexible Morning & Evening Shifts',
    icon: 'users',
  },
  {
    src: 'media/class-campus.mp4',
    type: 'video',
    label: 'SITBAI Jaranwala Campus',
    title: 'Har Qadam Par Guidance',
    sub: '1-on-1 Mentor Support',
    icon: 'check',
  },
  {
    src: 'media/certificate-ceremony.png',
    type: 'image',
    label: 'Certificate Ceremony',
    title: 'Verified Certification',
    sub: 'Graduate & Launch Your Career',
    icon: 'award',
  },
];

export const Scene6Classes: React.FC<{ data?: Partial<ClassesSceneProps> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, squareMediaSize, wideMediaWidth, wideMediaHeight } = useResponsiveLayout();

  const durationFrames = data?.durationFrames ?? 355;
  const clips = data?.clips?.length ? data.clips : DEFAULT_CLIPS;
  const perClip = Math.max(15, Math.floor(durationFrames / clips.length));

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [Math.max(10, durationFrames - 15), durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const idx = Math.min(clips.length - 1, Math.floor(frame / perClip));
  const active = clips[idx];
  const clipStart = idx * perClip;
  const localFrame = Math.max(0, frame - clipStart);
  const p = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 125 } });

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
          translate: `0px ${interpolate(p, [0, 1], [16, 0])}px`,
          opacity: interpolate(p, [0, 0.3], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <WindowFrame
          label={active.label}
          width={active.type === 'image' ? squareMediaSize : wideMediaWidth}
          height={active.type === 'image' ? squareMediaSize : wideMediaHeight}
        >
          {active.type === 'video' ? (
            <OffthreadVideo
              src={resolveMediaSrc(active.src)}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <Img
              src={resolveMediaSrc(active.src)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </WindowFrame>
      </div>

      <MotionCard
        key={`${active.title}-${idx}`}
        icon={active.icon}
        title={active.title}
        subtitle={active.sub}
        delay={clipStart}
      />
    </AbsoluteFill>
  );
};
