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
import { CoursesSceneSchema } from '../types/video-schema';
import { resolveMediaSrc } from './media-utils';
import { MotionCard } from './MotionWidgets';
import { useResponsiveLayout } from './useResponsiveLayout';
import { WindowFrame } from './WindowFrame';

export type CoursesSceneProps = z.infer<typeof CoursesSceneSchema>;

const DEFAULT_COURSES: CoursesSceneProps['slides'] = [
  { title: 'Digital Marketing', subtitle: 'Meta Ads, Google Ads & Funnels', icon: 'rocket', img: 'media/course-dm.png' },
  { title: 'AI Automation', subtitle: 'Smart Workflows & AI Agents', icon: 'sparkles', img: 'media/course-ai.png' },
  { title: 'E-Commerce & Shopify', subtitle: 'Dropshipping & Store Creation', icon: 'laptop', img: 'media/course-shopify.png' },
  { title: 'eBay Global Mastery', subtitle: 'Product Hunting & International Sales', icon: 'dollar', img: 'media/course-ebay.png' },
  { title: 'TikTok Shop', subtitle: 'Viral Commerce & Brand Scaling', icon: 'award', img: 'media/course-tiktok.png' },
];

export const Scene5Courses: React.FC<{ data?: Partial<CoursesSceneProps> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, squareMediaSize } = useResponsiveLayout();

  const durationFrames = data?.durationFrames ?? 305;
  const slides = data?.slides?.length ? data.slides : DEFAULT_COURSES;
  const perSlide = Math.max(15, Math.floor(durationFrames / slides.length));

  const enterOpacity = interpolate(frame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [Math.max(10, durationFrames - 13), durationFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const idx = Math.min(slides.length - 1, Math.floor(frame / perSlide));
  const active = slides[idx];
  const slideStart = idx * perSlide;
  const localFrame = Math.max(0, frame - slideStart);
  const cardSpring = spring({ frame: localFrame, fps, config: { damping: 14, stiffness: 135 } });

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
          scale: interpolate(cardSpring, [0, 1], [0.94, 1]),
          opacity: interpolate(cardSpring, [0, 0.35], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <WindowFrame label={`Courses • ${active.title}`} width={squareMediaSize} height={squareMediaSize}>
          <Img
            src={resolveMediaSrc(active.img)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </WindowFrame>
      </div>

      <MotionCard
        key={`${active.title}-${idx}`}
        icon={active.icon}
        title={active.title}
        subtitle={active.subtitle}
        delay={slideStart}
      />
    </AbsoluteFill>
  );
};
