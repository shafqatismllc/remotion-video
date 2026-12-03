import React from 'react';
import { Composition } from 'remotion';
import { DEFAULT_SITBAI_CONFIG } from './humanized/default-sitbai-config';
import { HumanizedCourseVideo } from './humanized/HumanizedCourseVideo';
import {
  getDimensionsForAspect,
  getTotalFrames,
  RootPropsSchema,
  VideoProjectConfig,
} from './types/video-schema';

const NEW_VIDEO_STARTER_CONFIG: VideoProjectConfig = {
  id: 'new-video-starter',
  title: 'New Promo / Reel Starter',
  aspectRatio: '1:1',
  fps: 30,
  theme: {
    backgroundColor: '#040B14',
    secondaryColor: '#0F172A',
    accentColor: '#22C55E',
    fontFamily: 'DynaPuff',
    cardStyle: 'cleanWhite',
    frameStyle: 'macWindow',
    background: {
      style: 'auroraGradient',
      customMediaUrl: '',
      customMediaType: 'image',
      blurPx: 0,
      overlayOpacity: 0.45,
    },
    watermark: {
      enabled: true,
      brandName: 'YOUR BRAND',
      badgeText: '2026 Edition',
      logoUrl: 'SITBAI.jpg',
    },
  },
  captionsStyle: {
    enabled: false,
    fontSize: 32,
    bottomOffset: 28,
    highlightColor: '#86EFAC',
  },
  audio: {
    voiceoverUrl: '',
    voiceoverVolume: 1,
    bgBeatEnabled: true,
    bgBeatUrl: 'audio/bg-beat-human.wav',
    bgBeatVolume: 0.2,
    audioDucking: true,
    sfxEnabled: true,
    whooshFrames: [0, 110, 250, 405, 545],
    popFrames: [15, 130, 270, 425],
  },
  captions: [
    { id: 'c1', startSec: 0, endSec: 3.5, text: 'Build viral motion videos in minutes!', highlight: 'viral' },
    { id: 'c2', startSec: 3.8, endSec: 8.2, text: 'Animated stats, comparisons, and reviews included.' },
  ],
  scenes: [
    {
      id: 'intro-kinetic',
      type: 'kineticTitle',
      durationFrames: 120,
      badgeText: 'NEW LAUNCH',
      headline: 'Build Viral Videos With Code',
      highlightWord: 'Viral',
      subtitle: 'Edit every text, stat, and clip live in Studio.',
      ctaText: 'Start Creating',
      tags: ['NEW', 'TRENDING', 'AI POWERED'],
    },
    {
      id: 'stats-proof',
      type: 'statsCounter',
      durationFrames: 150,
      pillLabel: 'Real Impact',
      stats: [
        { label: 'Students Trained', value: 2500, prefix: '', suffix: '+', icon: 'users' },
        { label: 'Practical Labs', value: 100, prefix: '', suffix: '%', icon: 'laptop' },
        { label: 'Client Growth', value: 300, prefix: '', suffix: '%', icon: 'rocket' },
      ],
    },
    {
      id: 'compare-ba',
      type: 'beforeAfter',
      durationFrames: 165,
      pillLabel: 'The Transformation',
      beforeTitle: 'Before',
      beforePoints: ['Slow manual editing', 'Boring static slides', 'Low viewer retention'],
      afterTitle: 'After',
      afterPoints: ['Instant spring motion', 'Synced kinetic captions', 'High-converting reels'],
    },
    {
      id: 'review-card',
      type: 'testimonial',
      durationFrames: 150,
      stars: 5,
      quote: 'Our promo videos look like an agency edited them — and we can update any text in seconds!',
      authorName: 'Muhammad Ali',
      authorRole: 'Digital Marketer',
      avatarUrl: 'media/el-1-student.png',
    },
    {
      id: 'split-cta',
      type: 'splitVideoText',
      durationFrames: 165,
      windowLabel: 'Live Campus Preview',
      mediaUrl: 'media/class-male-2.mp4',
      mediaType: 'video',
      title: 'Ready To Launch?',
      bullets: ['100% Editable Props', '1:1, 9:16 & 16:9 Ready', '4K / 1080p MP4 Export'],
      ctaLabel: 'Visit Today',
    },
    {
      id: 'device-showcase',
      type: 'deviceMockup',
      durationFrames: 165,
      deviceType: 'iphone',
      pillLabel: 'Mobile First',
      mediaUrl: 'media/course-shopify.png',
      mediaType: 'image',
      headline: 'Launch Your Online Store',
      subheadline: 'Watch orders roll in from your phone',
      progressPercent: 98,
      progressLabel: 'Success Rate',
    },
    {
      id: 'waveform-outro',
      type: 'audioWaveform',
      durationFrames: 150,
      badgeText: 'PODCAST • VOICEOVER',
      headline: 'Aaj Seekhein, Kal Kamayein',
      speakerName: 'SITBAI Mentors',
      speakerRole: 'Digital Skills Academy',
      avatarUrl: 'SITBAI.jpg',
      barCount: 28,
    },
  ],
};

const GLASS_STARTER_CONFIG: VideoProjectConfig = {
  ...NEW_VIDEO_STARTER_CONFIG,
  id: 'glass-starter',
  title: 'Glassmorphism Dark Starter',
  theme: {
    ...NEW_VIDEO_STARTER_CONFIG.theme,
    backgroundColor: '#050816',
    secondaryColor: '#1E1B4B',
    accentColor: '#38BDF8',
    fontFamily: 'Outfit',
    cardStyle: 'glassDark',
    frameStyle: 'glassFrame',
    background: {
      style: 'particles',
      customMediaUrl: '',
      customMediaType: 'image',
      blurPx: 0,
      overlayOpacity: 0.45,
    },
  },
};

const NEON_CREATOR_CONFIG: VideoProjectConfig = {
  ...NEW_VIDEO_STARTER_CONFIG,
  id: 'neon-creator',
  title: 'Neon Creator Starter',
  theme: {
    ...NEW_VIDEO_STARTER_CONFIG.theme,
    backgroundColor: '#090414',
    secondaryColor: '#1E0B36',
    accentColor: '#A855F7',
    fontFamily: 'Space Grotesk',
    cardStyle: 'neonBorder',
    frameStyle: 'neonGlow',
    background: {
      style: 'neonWaves',
      customMediaUrl: '',
      customMediaType: 'image',
      blurPx: 0,
      overlayOpacity: 0.45,
    },
  },
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SitbaiHumanizedVideo"
        component={HumanizedCourseVideo}
        schema={RootPropsSchema}
        durationInFrames={getTotalFrames(DEFAULT_SITBAI_CONFIG)}
        fps={DEFAULT_SITBAI_CONFIG.fps}
        width={1080}
        height={1080}
        defaultProps={{ config: DEFAULT_SITBAI_CONFIG }}
        calculateMetadata={({ props }) => {
          const cfg = (props?.config ?? DEFAULT_SITBAI_CONFIG) as VideoProjectConfig;
          const dims = getDimensionsForAspect(cfg.aspectRatio ?? '1:1');
          return {
            durationInFrames: getTotalFrames(cfg),
            fps: cfg.fps || 30,
            width: dims.width,
            height: dims.height,
          };
        }}
      />
      <Composition
        id="NewVideoStarter"
        component={HumanizedCourseVideo}
        schema={RootPropsSchema}
        durationInFrames={getTotalFrames(NEW_VIDEO_STARTER_CONFIG)}
        fps={NEW_VIDEO_STARTER_CONFIG.fps}
        width={1080}
        height={1080}
        defaultProps={{ config: NEW_VIDEO_STARTER_CONFIG }}
        calculateMetadata={({ props }) => {
          const cfg = (props?.config ?? NEW_VIDEO_STARTER_CONFIG) as VideoProjectConfig;
          const dims = getDimensionsForAspect(cfg.aspectRatio ?? '1:1');
          return {
            durationInFrames: getTotalFrames(cfg),
            fps: cfg.fps || 30,
            width: dims.width,
            height: dims.height,
          };
        }}
      />
      <Composition
        id="GlassmorphismStarter"
        component={HumanizedCourseVideo}
        schema={RootPropsSchema}
        durationInFrames={getTotalFrames(GLASS_STARTER_CONFIG)}
        fps={GLASS_STARTER_CONFIG.fps}
        width={1080}
        height={1080}
        defaultProps={{ config: GLASS_STARTER_CONFIG }}
        calculateMetadata={({ props }) => {
          const cfg = (props?.config ?? GLASS_STARTER_CONFIG) as VideoProjectConfig;
          const dims = getDimensionsForAspect(cfg.aspectRatio ?? '1:1');
          return {
            durationInFrames: getTotalFrames(cfg),
            fps: cfg.fps || 30,
            width: dims.width,
            height: dims.height,
          };
        }}
      />
      <Composition
        id="NeonCreatorStarter"
        component={HumanizedCourseVideo}
        schema={RootPropsSchema}
        durationInFrames={getTotalFrames(NEON_CREATOR_CONFIG)}
        fps={NEON_CREATOR_CONFIG.fps}
        width={1080}
        height={1080}
        defaultProps={{ config: NEON_CREATOR_CONFIG }}
        calculateMetadata={({ props }) => {
          const cfg = (props?.config ?? NEON_CREATOR_CONFIG) as VideoProjectConfig;
          const dims = getDimensionsForAspect(cfg.aspectRatio ?? '1:1');
          return {
            durationInFrames: getTotalFrames(cfg),
            fps: cfg.fps || 30,
            width: dims.width,
            height: dims.height,
          };
        }}
      />
    </>
  );
};
