import { zColor } from '@remotion/zod-types';
import { z } from 'zod';

export const AspectRatioSchema = z.enum(['1:1', '9:16', '16:9']);
export type AspectRatio = z.infer<typeof AspectRatioSchema>;

export const FontFamilySchema = z.enum([
  'DynaPuff',
  'Poppins',
  'Montserrat',
  'Outfit',
  'Space Grotesk',
  'Plus Jakarta Sans',
  'Bebas Neue',
]);
export type FontFamily = z.infer<typeof FontFamilySchema>;

export const BackgroundStyleSchema = z.enum([
  'techGrid',
  'auroraGradient',
  'neonWaves',
  'particles',
  'radialPulse',
  'sunsetMesh',
  'minimalSolid',
  'customMedia',
]);
export type BackgroundStyle = z.infer<typeof BackgroundStyleSchema>;

export const CardStyleSchema = z.enum([
  'cleanWhite',
  'glassDark',
  'neonBorder',
  'gradientCard',
  'minimalFlat',
  'brutalBold',
]);
export type CardStyle = z.infer<typeof CardStyleSchema>;

export const FrameStyleSchema = z.enum([
  'macWindow',
  'glassFrame',
  'neonGlow',
  'polaroid',
  'roundedClean',
  'browserBar',
  'minimalBorder',
]);
export type FrameStyle = z.infer<typeof FrameStyleSchema>;

/**
 * Supports any of the 1,500+ icons from `lucide-react` (e.g. "Sparkles", "TrendingUp",
 * "Zap", "Flame", "Crown", "Video", "Mic", "Bot", "ShoppingBag") as well as
 * lowercase aliases ("sparkles", "smartphone", "dollar", "laptop", "users", "award",
 * "mapPin", "rocket", "check", "clock").
 */
export const WidgetIconNameSchema = z.string().default('sparkles');
export type WidgetIconName = z.infer<typeof WidgetIconNameSchema>;

export const TAG_PRESETS = [
  'TRENDING',
  'NEW',
  'PRO TIP',
  'HOT OFFER',
  'AI POWERED',
  '100% PRACTICAL',
  'CERTIFIED',
  'ADMISSIONS OPEN',
  'CAREER',
  'INCOME',
  'BUSINESS',
  'FREELANCE',
  'GROWTH',
  'VERIFIED',
  'LIMITED SEATS',
  'LIVE LAB',
  '24/7 SUPPORT',
  'BEST SELLER',
  'VIRAL',
  'FAST TRACK',
] as const;

export const CaptionCueSchema = z.object({
  id: z.string(),
  startSec: z.number().min(0),
  endSec: z.number().min(0),
  text: z.string(),
  highlight: z.string().optional(),
});
export type CaptionCue = z.infer<typeof CaptionCueSchema>;

export const HookSceneSchema = z.object({
  id: z.string(),
  type: z.literal('hook'),
  durationFrames: z.number().int().min(30).default(245),
  pills: z
    .array(
      z.object({
        icon: WidgetIconNameSchema,
        label: z.string(),
      })
    )
    .default([
      { icon: 'mapPin', label: 'Jaranwala Walo!' },
      { icon: 'smartphone', label: 'Mobile Se Earning' },
    ]),
  windowLabel: z.string().default('Online Earning • Mobile & Laptop'),
  headline: z.string(),
  subheadline: z.string(),
  progressStart: z.number().min(0).max(1).default(0.15),
  progressEnd: z.number().min(0).max(1).default(1),
  badgeText: z.string().default('ONLINE EARNING'),
  windowIcons: z
    .tuple([WidgetIconNameSchema, WidgetIconNameSchema, WidgetIconNameSchema])
    .default(['smartphone', 'rocket', 'dollar']),
  bottomCards: z
    .array(
      z.object({
        icon: WidgetIconNameSchema,
        title: z.string(),
        subtitle: z.string(),
      })
    )
    .default([
      { icon: 'laptop', title: 'Digital Skills', subtitle: 'Practical Training' },
      { icon: 'dollar', title: 'Online Career', subtitle: 'Freelancing & E-Com' },
    ]),
});

export const PainPointsSceneSchema = z.object({
  id: z.string(),
  type: z.literal('painPoints'),
  durationFrames: z.number().int().min(30).default(390),
  badgeLabel: z.string().default('Kya Aap Bhi Pareshan Hain?'),
  items: z.array(
    z.object({
      tag: z.string(),
      text: z.string(),
      icon: WidgetIconNameSchema.default('Briefcase'),
      delay: z.number().int().min(0).default(10),
    })
  ),
});

export const SolutionSceneSchema = z.object({
  id: z.string(),
  type: z.literal('solution'),
  durationFrames: z.number().int().min(30).default(295),
  pillLabel: z.string().default('Pareshan Hone Ki Zaroorat Nahi!'),
  imageUrl: z.string().default('media/no-worry.jpg'),
  imageWindowLabel: z.string().default('SITBAI • Transform Your Future'),
  cardTitle: z.string().default('Behtareen Mauqa'),
  cardSubtitle: z.string().default('Aaj ke Daur ki Digital Skills'),
  videoUrl: z.string().default('media/class-male-1.mp4'),
  videoWindowLabel: z.string().default('SITBAI Jaranwala • Male Batch'),
  labPillLabel: z.string().default('100% Practical Computer Labs'),
  labTitle: z.string().default('Expert Trainers'),
  labSubtitle: z.string().default('Live Classroom Mentorship'),
  femaleVideoUrl: z.string().default('media/class-female.mp4'),
  femaleWindowLabel: z.string().default('SITBAI Jaranwala • Female Batch'),
  femalePillLabel: z.string().default('Separate Female Batches'),
  femaleTitle: z.string().default('Supportive Environment'),
  femaleSubtitle: z.string().default('Learn Safely & Confidently'),
});

export const AudienceSceneSchema = z.object({
  id: z.string(),
  type: z.literal('audience'),
  durationFrames: z.number().int().min(30).default(335),
  slides: z.array(
    z.object({
      label: z.string(),
      sub: z.string(),
      icon: WidgetIconNameSchema,
      img: z.string(),
    })
  ),
  certificateImg: z.string().default('media/certificate-ceremony.png'),
  certificateLabel: z.string().default('SITBAI • Certificate Ceremony'),
  certificateTitle: z.string().default('Yeh Mauqa Aap Sab Ke Liye Hai'),
  certificateSub: z.string().default('Verified Skills & Real Success'),
});

export const CoursesSceneSchema = z.object({
  id: z.string(),
  type: z.literal('courses'),
  durationFrames: z.number().int().min(30).default(305),
  slides: z.array(
    z.object({
      title: z.string(),
      subtitle: z.string(),
      icon: WidgetIconNameSchema,
      img: z.string(),
    })
  ),
});

export const ClassesSceneSchema = z.object({
  id: z.string(),
  type: z.literal('classes'),
  durationFrames: z.number().int().min(30).default(355),
  clips: z.array(
    z.object({
      src: z.string(),
      type: z.enum(['video', 'image']).default('video'),
      label: z.string(),
      title: z.string(),
      sub: z.string(),
      icon: WidgetIconNameSchema,
    })
  ),
});

export const LocationEndSceneSchema = z.object({
  id: z.string(),
  type: z.literal('locationEnd'),
  durationFrames: z.number().int().min(30).default(595),
  mapVideoUrl: z.string().default('media/map-sitbai.mp4'),
  mapLabel: z.string().default('Google Maps • SITBAI Jaranwala'),
  mapTitle: z.string().default('Visit SITBAI Jaranwala'),
  mapSub: z.string().default('Apne Online Career Ki Shuruaat Karein'),
  scheduleBadge: z.string().default('Morning • Evening • Weekend'),
  addressVideoUrl: z.string().default('media/address-walk.mp4'),
  addressLabel: z.string().default('Circular Road'),
  addressTitle: z.string().default('Malik Plaza, 2nd Floor'),
  addressSub: z.string().default('Opp. Food Shod Restaurant, Circular Road, Jaranwala'),
  endHeadline: z.string().default('Aaj Seekhein... Kal Kamayein...'),
  endSub: z.string().default('Aur Apna Mustaqbil Khud Banayein!'),
  logoUrl: z.string().default('SITBAI.jpg'),
  ctaText: z.string().default('ADMISSIONS OPEN • WHATSAPP'),
  phoneNumbers: z.string().default('03005101874 • 03019733324'),
  websiteText: z.string().default('sitbai.com'),
});

export const CustomCardSceneSchema = z.object({
  id: z.string(),
  type: z.literal('customCard'),
  durationFrames: z.number().int().min(30).default(150),
  pillIcon: WidgetIconNameSchema.default('sparkles'),
  pillLabel: z.string().default('New Highlight'),
  windowLabel: z.string().default('SITBAI • Featured'),
  mediaUrl: z.string().default('media/course-dm.png'),
  mediaType: z.enum(['image', 'video']).default('image'),
  title: z.string().default('Custom Scene Title'),
  subtitle: z.string().default('Edit text, media, and duration in Studio'),
  cardIcon: WidgetIconNameSchema.default('rocket'),
});

export const KineticTitleSceneSchema = z.object({
  id: z.string(),
  type: z.literal('kineticTitle'),
  durationFrames: z.number().int().min(30).default(120),
  badgeText: z.string().default('NEW LAUNCH'),
  headline: z.string().default('Build Viral Videos With Code'),
  highlightWord: z.string().default('Viral'),
  subtitle: z.string().default('Fast, humanized motion graphics in seconds.'),
  ctaText: z.string().default('Get Started Today'),
  tags: z.array(z.string()).default(['NEW', 'TRENDING', 'AI POWERED']),
});

export const StatsCounterSceneSchema = z.object({
  id: z.string(),
  type: z.literal('statsCounter'),
  durationFrames: z.number().int().min(30).default(150),
  pillLabel: z.string().default('Proven Results'),
  stats: z
    .array(
      z.object({
        label: z.string(),
        value: z.number(),
        prefix: z.string().default(''),
        suffix: z.string().default('+'),
        icon: WidgetIconNameSchema.default('rocket'),
      })
    )
    .default([
      { label: 'Students Trained', value: 2500, prefix: '', suffix: '+', icon: 'users' },
      { label: 'Practical Labs', value: 100, prefix: '', suffix: '%', icon: 'laptop' },
      { label: 'Success Rate', value: 96, prefix: '', suffix: '%', icon: 'award' },
    ]),
});

export const BeforeAfterSceneSchema = z.object({
  id: z.string(),
  type: z.literal('beforeAfter'),
  durationFrames: z.number().int().min(30).default(165),
  pillLabel: z.string().default('The Transformation'),
  beforeTitle: z.string().default('Before'),
  beforePoints: z.array(z.string()).default(['No clear direction', 'Zero online income', 'Wasting time on reels']),
  afterTitle: z.string().default('After'),
  afterPoints: z.array(z.string()).default(['High-demand digital skills', 'Real client projects', 'Consistent online earning']),
});

export const TestimonialSceneSchema = z.object({
  id: z.string(),
  type: z.literal('testimonial'),
  durationFrames: z.number().int().min(30).default(150),
  stars: z.number().int().min(1).max(5).default(5),
  quote: z.string().default('Learning practical digital marketing & AI automation completely changed my career!'),
  authorName: z.string().default('Muhammad Ali'),
  authorRole: z.string().default('Freelancer & Store Owner'),
  avatarUrl: z.string().default('media/el-1-student.png'),
});

export const SplitVideoTextSceneSchema = z.object({
  id: z.string(),
  type: z.literal('splitVideoText'),
  durationFrames: z.number().int().min(30).default(180),
  windowLabel: z.string().default('Live Demo'),
  mediaUrl: z.string().default('media/class-male-2.mp4'),
  mediaType: z.enum(['video', 'image']).default('video'),
  title: z.string().default('Why Choose Us?'),
  bullets: z.array(z.string()).default(['100% Practical Training', '1-on-1 Mentorship', 'Real Portfolio Projects']),
  ctaLabel: z.string().default('Enroll Now'),
});

export const DeviceMockupSceneSchema = z.object({
  id: z.string(),
  type: z.literal('deviceMockup'),
  durationFrames: z.number().int().min(30).default(165),
  deviceType: z.enum(['iphone', 'macbook']).default('iphone'),
  pillLabel: z.string().default('Mobile & Web Ready'),
  mediaUrl: z.string().default('media/course-shopify.png'),
  mediaType: z.enum(['image', 'video']).default('image'),
  headline: z.string().default('Launch Your Online Store'),
  subheadline: z.string().default('Watch orders roll in from your phone'),
  progressPercent: z.number().int().min(0).max(100).default(98),
  progressLabel: z.string().default('Success Rate'),
});

export const AudioWaveformSceneSchema = z.object({
  id: z.string(),
  type: z.literal('audioWaveform'),
  durationFrames: z.number().int().min(30).default(150),
  badgeText: z.string().default('PODCAST • VOICEOVER'),
  headline: z.string().default('Aaj Seekhein, Kal Kamayein'),
  speakerName: z.string().default('SITBAI Mentors'),
  speakerRole: z.string().default('Digital Skills Academy'),
  avatarUrl: z.string().default('SITBAI.jpg'),
  barCount: z.number().int().min(12).max(48).default(28),
});

export const SceneConfigSchema = z.discriminatedUnion('type', [
  HookSceneSchema,
  PainPointsSceneSchema,
  SolutionSceneSchema,
  AudienceSceneSchema,
  CoursesSceneSchema,
  ClassesSceneSchema,
  LocationEndSceneSchema,
  CustomCardSceneSchema,
  KineticTitleSceneSchema,
  StatsCounterSceneSchema,
  BeforeAfterSceneSchema,
  TestimonialSceneSchema,
  SplitVideoTextSceneSchema,
  DeviceMockupSceneSchema,
  AudioWaveformSceneSchema,
]);
export type SceneConfig = z.infer<typeof SceneConfigSchema>;

export const VideoProjectConfigSchema = z.object({
  id: z.string().describe('Project ID'),
  title: z.string().describe('📝 Video Title'),
  aspectRatio: AspectRatioSchema.default('1:1').describe('📐 Video Size (1:1 Square, 9:16 Reels, 16:9 YouTube)'),
  fps: z.number().int().min(24).max(60).default(30).describe('🎞️ Frames Per Second (FPS)'),
  theme: z
    .object({
      backgroundColor: zColor().default('#031109').describe('🎨 Primary Background Color'),
      secondaryColor: zColor().default('#072214').describe('🎨 Secondary Gradient Color'),
      accentColor: zColor().default('#52A631').describe('✨ Accent / Highlight Color'),
      fontFamily: FontFamilySchema.default('DynaPuff').describe('🔤 Google Font'),
      cardStyle: CardStyleSchema.default('cleanWhite').describe('🃏 Card Design Style (6 Options)'),
      frameStyle: FrameStyleSchema.default('macWindow').describe('🖼️ Window Frame Style (7 Options)'),
      background: z
        .object({
          style: BackgroundStyleSchema.default('techGrid').describe('🌌 Animated Background Style (8 Options)'),
          customMediaUrl: z.string().default('').describe('📁 Custom BG Image/Video (e.g. media/no-worry.jpg)'),
          customMediaType: z.enum(['image', 'video']).default('image').describe('🎬 Custom BG Media Type'),
          blurPx: z.number().min(0).max(30).default(0).describe('💧 Custom BG Blur (px)'),
          overlayOpacity: z.number().min(0).max(0.95).default(0.45).describe('🌑 Dark Overlay Opacity'),
        })
        .default({
          style: 'techGrid',
          customMediaUrl: '',
          customMediaType: 'image',
          blurPx: 0,
          overlayOpacity: 0.45,
        })
        .describe('🌌 Background Settings'),
      watermark: z
        .object({
          enabled: z.boolean().default(true).describe('Show Top Watermark'),
          brandName: z.string().default('SITBAI').describe('Brand Name'),
          badgeText: z.string().default('Jaranwala').describe('Right Pill Badge'),
          logoUrl: z.string().default('SITBAI.jpg').describe('Logo Image Path'),
        })
        .describe('🏷️ Top Brand Watermark'),
    })
    .describe('🎨 Theme, Colors, Cards & Frames'),
  captionsStyle: z
    .object({
      enabled: z.boolean().default(false).describe('💬 Show Subtitles / Captions'),
      fontSize: z.number().int().min(16).max(64).default(30).describe('Caption Font Size'),
      bottomOffset: z.number().int().min(10).max(200).default(28).describe('Bottom Spacing (px)'),
      highlightColor: zColor().default('#86EFAC').describe('Active Word Highlight Color'),
    })
    .default({
      enabled: false,
      fontSize: 30,
      bottomOffset: 28,
      highlightColor: '#86EFAC',
    })
    .describe('💬 Subtitles & Caption Style'),
  audio: z
    .object({
      voiceoverUrl: z.string().optional().describe('🎙️ Voiceover Audio Path (e.g. audio/urdu-real-vo.mp3)'),
      voiceoverVolume: z.number().min(0).max(2).default(1).describe('Voiceover Volume'),
      bgBeatEnabled: z.boolean().default(true).describe('🎵 Enable Background Music'),
      bgBeatUrl: z.string().default('audio/bg-beat-human.wav').describe('Background Beat Path'),
      bgBeatVolume: z.number().min(0).max(1).default(0.12).describe('Background Music Volume'),
      audioDucking: z.boolean().default(true).describe('Auto-Lower Music During Voiceover'),
      sfxEnabled: z.boolean().default(true).describe('🔊 Enable Whoosh & Pop SFX'),
      whooshFrames: z.array(z.number().int()).default([0, 235, 615, 900, 1225, 1520, 1865]).describe('Whoosh Trigger Frames'),
      popFrames: z.array(z.number().int()).default([18, 240, 680, 900, 1225, 1520]).describe('Pop Trigger Frames'),
    })
    .describe('🔊 Audio, Music & Sound Effects'),
  captions: z.array(CaptionCueSchema).default([]).describe('💬 Caption Cues List'),
  scenes: z.array(SceneConfigSchema).min(1).describe('🎬 Video Scenes Timeline (+ Add / Reorder)'),
});

export type VideoProjectConfig = z.infer<typeof VideoProjectConfigSchema>;

export const RootPropsSchema = z.object({
  config: VideoProjectConfigSchema,
  aspectRatio: AspectRatioSchema.optional().describe('📐 Optional Aspect Ratio Override'),
});
export type RootProps = z.infer<typeof RootPropsSchema>;

export const SCENE_OVERLAP_FRAMES = 10;

export interface TimelineEntry {
  scene: SceneConfig;
  from: number;
  end: number;
}

export function computeSceneTimeline(
  scenes: SceneConfig[],
  overlap: number = SCENE_OVERLAP_FRAMES
): TimelineEntry[] {
  let cursor = 0;
  return scenes.map((scene, idx) => {
    const safeOverlap = Math.min(overlap, Math.max(0, scene.durationFrames - 1));
    const from = idx === 0 ? 0 : Math.max(0, cursor - safeOverlap);
    const end = from + scene.durationFrames;
    cursor = end;
    return { scene, from, end };
  });
}

export function getDimensionsForAspect(aspectRatio: AspectRatio): { width: number; height: number } {
  if (aspectRatio === '9:16') return { width: 1080, height: 1920 };
  if (aspectRatio === '16:9') return { width: 1920, height: 1080 };
  return { width: 1080, height: 1080 };
}

export function getTotalFrames(config: VideoProjectConfig): number {
  const timeline = computeSceneTimeline(config.scenes);
  if (timeline.length === 0) return 30;
  return Math.max(30, timeline[timeline.length - 1].end);
}
