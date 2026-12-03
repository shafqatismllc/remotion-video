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
import { CustomCardSceneSchema } from '../types/video-schema';
import { resolveMediaSrc } from './media-utils';
import { MotionCard, MotionPill } from './MotionWidgets';
import { WindowFrame } from './WindowFrame';

export type CustomCardSceneProps = z.infer<typeof CustomCardSceneSchema>;

export const Scene8CustomCard: React.FC<{ data?: Partial<CustomCardSceneProps> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const durationFrames = data?.durationFrames ?? 150;
  const pillIcon = data?.pillIcon ?? 'sparkles';
  const pillLabel = data?.pillLabel ?? 'New Highlight';
  const windowLabel = data?.windowLabel ?? 'SITBAI • Featured';
  const mediaUrl = data?.mediaUrl ?? 'media/course-dm.png';
  const mediaType = data?.mediaType ?? 'image';
  const title = data?.title ?? 'Custom Scene Title';
  const subtitle = data?.subtitle ?? 'Edit text, media, and duration in Studio';
  const cardIcon = data?.cardIcon ?? 'rocket';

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

  const p = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
        padding: '90px 48px 40px 48px',
        zIndex: 10,
      }}
    >
      <MotionPill icon={pillIcon} label={pillLabel} delay={4} />

      <div
        style={{
          transform: `scale(${interpolate(p, [0, 1], [0.94, 1])})`,
          opacity: interpolate(p, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <WindowFrame
          label={windowLabel}
          width={mediaType === 'video' ? 900 : 580}
          height={mediaType === 'video' ? 506 : 580}
        >
          {mediaType === 'video' ? (
            <OffthreadVideo
              src={resolveMediaSrc(mediaUrl)}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <Img
              src={resolveMediaSrc(mediaUrl)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )}
        </WindowFrame>
      </div>

      <MotionCard icon={cardIcon} title={title} subtitle={subtitle} delay={16} />
    </AbsoluteFill>
  );
};
