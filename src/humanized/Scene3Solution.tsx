import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  useCurrentFrame,
} from 'remotion';
import { z } from 'zod';
import { SolutionSceneSchema } from '../types/video-schema';
import { resolveMediaSrc } from './media-utils';
import { MotionCard, MotionPill } from './MotionWidgets';
import { useResponsiveLayout } from './useResponsiveLayout';
import { WindowFrame } from './WindowFrame';

export type SolutionSceneProps = z.infer<typeof SolutionSceneSchema>;

export const Scene3Solution: React.FC<{ data?: Partial<SolutionSceneProps> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { stagePadding, squareMediaSize, wideMediaWidth, wideMediaHeight } = useResponsiveLayout();

  const durationFrames = data?.durationFrames ?? 295;
  const pillLabel = data?.pillLabel ?? 'Pareshan Hone Ki Zaroorat Nahi!';
  const imageUrl = data?.imageUrl ?? 'media/no-worry.jpg';
  const imageWindowLabel = data?.imageWindowLabel ?? 'SITBAI • Transform Your Future';
  const cardTitle = data?.cardTitle ?? 'Behtareen Mauqa';
  const cardSubtitle = data?.cardSubtitle ?? 'Aaj ke Daur ki Digital Skills';

  const videoUrl = data?.videoUrl ?? 'media/class-male-1.mp4';
  const videoWindowLabel = data?.videoWindowLabel ?? 'SITBAI Jaranwala • Male Batch';
  const labPillLabel = data?.labPillLabel ?? '100% Practical Computer Labs';
  const labTitle = data?.labTitle ?? 'Expert Trainers';
  const labSubtitle = data?.labSubtitle ?? 'Live Classroom Mentorship';

  const femaleVideoUrl = data?.femaleVideoUrl ?? 'media/class-female.mp4';
  const femaleWindowLabel = data?.femaleWindowLabel ?? 'SITBAI Jaranwala • Female Batch';
  const femalePillLabel = data?.femalePillLabel ?? 'Separate Female Batches';
  const femaleTitle = data?.femaleTitle ?? 'Supportive Environment';
  const femaleSubtitle = data?.femaleSubtitle ?? 'Learn Safely & Confidently';

  const seg1 = Math.floor(durationFrames * 0.31);
  const seg2 = Math.floor(durationFrames * 0.35);
  const seg3 = Math.max(30, durationFrames - seg1 - seg2);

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
        gap: 20,
        padding: stagePadding,
        zIndex: 10,
      }}
    >
      <Sequence from={0} durationInFrames={seg1} layout="none">
        <MotionPill icon="sparkles" label={pillLabel} delay={4} />
        <WindowFrame label={imageWindowLabel} width={squareMediaSize} height={squareMediaSize}>
          <Img
            src={resolveMediaSrc(imageUrl)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </WindowFrame>
        <MotionCard icon="rocket" title={cardTitle} subtitle={cardSubtitle} delay={24} />
      </Sequence>

      <Sequence from={seg1} durationInFrames={seg2} layout="none">
        <MotionPill icon="laptop" label={labPillLabel} delay={4} />
        <WindowFrame label={videoWindowLabel} width={wideMediaWidth} height={wideMediaHeight}>
          <OffthreadVideo
            src={resolveMediaSrc(videoUrl)}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </WindowFrame>
        <MotionCard icon="users" title={labTitle} subtitle={labSubtitle} delay={24} />
      </Sequence>

      <Sequence from={seg1 + seg2} durationInFrames={seg3} layout="none">
        <MotionPill icon="award" label={femalePillLabel} delay={4} />
        <WindowFrame label={femaleWindowLabel} width={wideMediaWidth} height={wideMediaHeight}>
          <OffthreadVideo
            src={resolveMediaSrc(femaleVideoUrl)}
            muted
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </WindowFrame>
        <MotionCard icon="check" title={femaleTitle} subtitle={femaleSubtitle} delay={24} />
      </Sequence>
    </AbsoluteFill>
  );
};
