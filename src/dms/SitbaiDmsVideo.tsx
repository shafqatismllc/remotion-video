import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  Award,
  Bot,
  Building2,
  Globe,
  GraduationCap,
  Laptop,
  MapPin,
  Megaphone,
  PhoneCall,
  Rocket,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { HumanBackground } from '../humanized/HumanBackground';
import { HumanWatermark } from '../humanized/HumanWatermark';

export const DMS_TOTAL_FRAMES = 720; // 24.0s at 30fps (under 30s max)
export const DMS_FPS = 30;

const BRAND = {
  bg: '#031109',
  bgSecondary: '#072214',
  accent: '#52A631',
  accentLight: '#86EFAC',
  accentGlow: 'rgba(82, 166, 49, 0.35)',
  cardBg: 'rgba(10, 34, 21, 0.86)',
  cardBorder: 'rgba(134, 239, 172, 0.24)',
  text: '#FFFFFF',
  muted: '#BBF7D0',
};

const PulsingDot: React.FC<{ color?: string }> = ({ color = BRAND.accentLight }) => {
  const frame = useCurrentFrame();
  const scale = 1 + Math.sin(frame * 0.2) * 0.22;
  return (
    <div
      style={{
        width: 14,
        height: 14,
        borderRadius: '50%',
        backgroundColor: color,
        boxShadow: `0 0 12px ${color}`,
        scale,
        flexShrink: 0,
      }}
    />
  );
};

// ---------------------------------------------------------------------------
// SCENE 1: Hook — Admissions Open + DMS Program (0..165 frames / 0.0s..5.5s)
// ---------------------------------------------------------------------------
const Scene1AdmissionsHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = 165;

  const badgeSpring = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const heroSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 14, stiffness: 115 } });
  const iconPulse = 1 + Math.sin(frame * 0.12) * 0.04;
  const iconFloat = Math.sin(frame * 0.09) * 6;

  const sub1Spring = spring({ frame: Math.max(0, frame - 72), fps, config: { damping: 13, stiffness: 140 } });
  const sub2Spring = spring({ frame: Math.max(0, frame - 92), fps, config: { damping: 13, stiffness: 140 } });

  const exitOpacity = interpolate(frame, [duration - 14, duration], [1, 0], {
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
        padding: '105px 60px 54px 60px',
        gap: 28,
        zIndex: 10,
      }}
    >
      {/* Top Admissions Open Pill */}
      <div
        style={{
          scale: interpolate(badgeSpring, [0, 1], [0.75, 1]),
          opacity: badgeSpring,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          backgroundColor: 'rgba(82, 166, 49, 0.22)',
          border: `2px solid ${BRAND.accentLight}`,
          borderRadius: 999,
          padding: '14px 32px',
          boxShadow: `0 12px 32px ${BRAND.accentGlow}`,
          zIndex: 20,
        }}
      >
        <PulsingDot />
        <GraduationCap size={32} color={BRAND.accentLight} strokeWidth={2.4} />
        <span
          style={{
            color: BRAND.text,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 1.8,
          }}
        >
          ADMISSIONS OPEN
        </span>
      </div>

      {/* Center Hero Icon Card */}
      <div
        style={{
          scale: interpolate(heroSpring, [0, 1], [0.85, 1]),
          opacity: heroSpring,
          width: '100%',
          maxWidth: 860,
          backgroundColor: BRAND.cardBg,
          border: `2px solid ${BRAND.cardBorder}`,
          borderRadius: 40,
          padding: '50px 44px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 22,
          boxShadow: '0 32px 80px rgba(0, 0, 0, 0.55)',
          backdropFilter: 'blur(18px)',
          position: 'relative',
          zIndex: 15,
        }}
      >
        {/* Huge Expressive Icon */}
        <div
          style={{
            width: 176,
            height: 176,
            borderRadius: 44,
            background: `linear-gradient(135deg, ${BRAND.accent} 0%, #22C55E 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 20px 50px ${BRAND.accentGlow}`,
            scale: iconPulse,
            translate: `0px ${iconFloat}px`,
          }}
        >
          <Rocket size={98} color="#FFFFFF" strokeWidth={2.2} />
        </div>

        <div
          style={{
            textAlign: 'center',
            zIndex: 25,
          }}
        >
          <div
            style={{
              color: BRAND.text,
              fontSize: 72,
              fontWeight: 900,
              letterSpacing: -1,
              lineHeight: 1.05,
            }}
          >
            DMS PROGRAM
          </div>
          <div
            style={{
              color: BRAND.accentLight,
              fontSize: 32,
              fontWeight: 700,
              marginTop: 10,
              letterSpacing: 0.5,
            }}
          >
            4-in-1 Future Skills Combo
          </div>
        </div>
      </div>

      {/* Bottom 2 Minimal Icon Badges */}
      <div style={{ display: 'flex', gap: 22, width: '100%', maxWidth: 860, zIndex: 20 }}>
        <div
          style={{
            flex: 1,
            scale: interpolate(sub1Spring, [0, 1], [0.8, 1]),
            opacity: sub1Spring,
            backgroundColor: BRAND.cardBg,
            border: `1.5px solid ${BRAND.cardBorder}`,
            borderRadius: 26,
            padding: '20px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <TrendingUp size={42} color={BRAND.accentLight} strokeWidth={2.3} />
          <span style={{ color: BRAND.text, fontSize: 28, fontWeight: 800 }}>Career Upgrade</span>
        </div>

        <div
          style={{
            flex: 1,
            scale: interpolate(sub2Spring, [0, 1], [0.8, 1]),
            opacity: sub2Spring,
            backgroundColor: BRAND.cardBg,
            border: `1.5px solid ${BRAND.cardBorder}`,
            borderRadius: 26,
            padding: '20px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
          }}
        >
          <Award size={42} color={BRAND.accentLight} strokeWidth={2.3} />
          <span style={{ color: BRAND.text, fontSize: 28, fontWeight: 800 }}>Certified</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// SCENE 2: 4-Skill Combo Grid (155..360 frames / 5.17s..12.0s)
// ---------------------------------------------------------------------------
interface SkillTileProps {
  title: string;
  Icon: React.FC<{ size?: number; color?: string; strokeWidth?: number }>;
  gradient: string;
  popDelay: number;
  highlightStart: number;
  highlightEnd: number;
  allPulseStart: number;
}

const SkillTile: React.FC<SkillTileProps> = ({
  title,
  Icon,
  gradient,
  popDelay,
  highlightStart,
  highlightEnd,
  allPulseStart,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - popDelay),
    fps,
    config: { damping: 13, stiffness: 135 },
  });

  const isHighlighted =
    (frame >= highlightStart && frame <= highlightEnd) || frame >= allPulseStart;

  const activeScale = isHighlighted
    ? 1.04 + Math.sin((frame - highlightStart) * 0.22) * 0.025
    : 1;

  return (
    <div
      style={{
        opacity: enter,
        scale: interpolate(enter, [0, 1], [0.78, 1]) * activeScale,
        backgroundColor: isHighlighted ? 'rgba(18, 58, 34, 0.94)' : BRAND.cardBg,
        border: isHighlighted
          ? `3px solid ${BRAND.accentLight}`
          : `1.5px solid ${BRAND.cardBorder}`,
        borderRadius: 34,
        padding: '32px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 20,
        boxShadow: isHighlighted
          ? `0 20px 54px ${BRAND.accentGlow}`
          : '0 18px 42px rgba(0, 0, 0, 0.42)',
      }}
    >
      <div
        style={{
          width: 136,
          height: 136,
          borderRadius: 34,
          background: gradient,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 14px 32px rgba(0, 0, 0, 0.35)',
        }}
      >
        <Icon size={76} color="#FFFFFF" strokeWidth={2.2} />
      </div>
      <span
        style={{
          color: BRAND.text,
          fontSize: 32,
          fontWeight: 800,
          textAlign: 'center',
          lineHeight: 1.15,
          zIndex: 20,
        }}
      >
        {title}
      </span>
    </div>
  );
};

const Scene2ComboSkills: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = 205;

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [duration - 12, duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const comboPillSpring = spring({
    frame: Math.max(0, frame - 149),
    fps,
    config: { damping: 12, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enterOpacity, exitOpacity),
        justifyContent: 'center',
        alignItems: 'center',
        padding: '105px 56px 50px 56px',
        gap: 24,
        zIndex: 10,
      }}
    >
      {/* Minimal Top Label */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: 'rgba(82, 166, 49, 0.18)',
          border: `1.5px solid ${BRAND.cardBorder}`,
          borderRadius: 999,
          padding: '10px 26px',
        }}
      >
        <Sparkles size={26} color={BRAND.accentLight} strokeWidth={2.3} />
        <span style={{ color: BRAND.accentLight, fontSize: 24, fontWeight: 800, letterSpacing: 1.4 }}>
          4 POWERFUL SKILLS
        </span>
      </div>

      {/* 2x2 Big-Icon Bento Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 24,
          width: '100%',
          maxWidth: 880,
          flex: 1,
          maxHeight: 650,
        }}
      >
        <SkillTile
          title="Digital Marketing"
          Icon={Megaphone}
          gradient="linear-gradient(135deg, #22C55E 0%, #15803D 100%)"
          popDelay={8}
          highlightStart={10}
          highlightEnd={52}
          allPulseStart={149}
        />
        <SkillTile
          title="AI Automation"
          Icon={Bot}
          gradient="linear-gradient(135deg, #10B981 0%, #047857 100%)"
          popDelay={50}
          highlightStart={55}
          highlightEnd={91}
          allPulseStart={149}
        />
        <SkillTile
          title="E-Commerce"
          Icon={Globe}
          gradient="linear-gradient(135deg, #34D399 0%, #059669 100%)"
          popDelay={88}
          highlightStart={94}
          highlightEnd={115}
          allPulseStart={149}
        />
        <SkillTile
          title="Shopify Combo"
          Icon={ShoppingBag}
          gradient="linear-gradient(135deg, #52A631 0%, #166534 100%)"
          popDelay={112}
          highlightStart={117}
          highlightEnd={146}
          allPulseStart={149}
        />
      </div>

      {/* Combo Confirmation Pill */}
      <div
        style={{
          opacity: comboPillSpring,
          scale: interpolate(comboPillSpring, [0, 1], [0.8, 1]),
          backgroundColor: BRAND.accent,
          borderRadius: 999,
          padding: '12px 34px',
          boxShadow: `0 12px 30px ${BRAND.accentGlow}`,
        }}
      >
        <span style={{ color: '#FFFFFF', fontSize: 26, fontWeight: 900, letterSpacing: 1.2 }}>
          ALL IN ONE COMBO
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// SCENE 3: 100% Practical On-Site Classes Only (350..465 frames / 11.67s..15.5s)
// ---------------------------------------------------------------------------
const Scene3OnSiteOnly: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const duration = 115;

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitOpacity = interpolate(frame, [duration - 12, duration], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const card1Spring = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 13, stiffness: 130 } });
  const card2Spring = spring({ frame: Math.max(0, frame - 46), fps, config: { damping: 13, stiffness: 130 } });

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(enterOpacity, exitOpacity),
        justifyContent: 'center',
        alignItems: 'center',
        padding: '105px 60px 55px 60px',
        gap: 30,
        zIndex: 10,
      }}
    >
      {/* Card 1: 100% Practical */}
      <div
        style={{
          scale: interpolate(card1Spring, [0, 1], [0.82, 1]),
          opacity: card1Spring,
          width: '100%',
          maxWidth: 860,
          backgroundColor: BRAND.cardBg,
          border: `2px solid ${BRAND.cardBorder}`,
          borderRadius: 38,
          padding: '44px 48px',
          display: 'flex',
          alignItems: 'center',
          gap: 36,
          boxShadow: '0 26px 64px rgba(0, 0, 0, 0.48)',
        }}
      >
        <div
          style={{
            width: 152,
            height: 152,
            borderRadius: 38,
            background: `linear-gradient(135deg, ${BRAND.accent} 0%, #15803D 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: `0 16px 38px ${BRAND.accentGlow}`,
          }}
        >
          <Laptop size={84} color="#FFFFFF" strokeWidth={2.2} />
        </div>
        <div style={{ zIndex: 20 }}>
          <div style={{ color: BRAND.accentLight, fontSize: 64, fontWeight: 900, lineHeight: 1 }}>
            100%
          </div>
          <div style={{ color: BRAND.text, fontSize: 44, fontWeight: 800, marginTop: 6 }}>
            Practical Labs
          </div>
        </div>
      </div>

      {/* Card 2: On-Site Classes Only */}
      <div
        style={{
          scale: interpolate(card2Spring, [0, 1], [0.82, 1]),
          opacity: card2Spring,
          width: '100%',
          maxWidth: 860,
          backgroundColor: 'rgba(18, 58, 34, 0.92)',
          border: `2.5px solid ${BRAND.accentLight}`,
          borderRadius: 38,
          padding: '44px 48px',
          display: 'flex',
          alignItems: 'center',
          gap: 36,
          boxShadow: `0 26px 70px ${BRAND.accentGlow}`,
        }}
      >
        <div
          style={{
            width: 152,
            height: 152,
            borderRadius: 38,
            background: 'linear-gradient(135deg, #22C55E 0%, #059669 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 16px 38px rgba(34, 197, 94, 0.35)',
          }}
        >
          <Building2 size={84} color="#FFFFFF" strokeWidth={2.2} />
        </div>
        <div style={{ zIndex: 20 }}>
          <div style={{ color: BRAND.text, fontSize: 48, fontWeight: 900, lineHeight: 1.1 }}>
            On-Site Classes
          </div>
          <div style={{ color: BRAND.accentLight, fontSize: 32, fontWeight: 800, marginTop: 8 }}>
            Physical Campus Only
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// SCENE 4: Location & Contact End Card (455..720 frames / 15.17s..24.0s)
// ---------------------------------------------------------------------------
const Scene4LocationContact: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const logoSpring = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 14, stiffness: 130 } });
  const locSpring = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 14, stiffness: 125 } });
  const contactSpring = spring({ frame: Math.max(0, frame - 75), fps, config: { damping: 14, stiffness: 125 } });
  const ctaSpring = spring({ frame: Math.max(0, frame - 120), fps, config: { damping: 12, stiffness: 140 } });

  const ctaPulse = 1 + Math.sin(frame * 0.14) * 0.03;

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity,
        justifyContent: 'center',
        alignItems: 'center',
        padding: '54px 60px',
        gap: 24,
        zIndex: 10,
      }}
    >
      {/* Full SITBAI Logo Header */}
      <div
        style={{
          scale: interpolate(logoSpring, [0, 1], [0.78, 1]),
          opacity: logoSpring,
          display: 'flex',
          alignItems: 'center',
          gap: 22,
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: '50%',
            overflow: 'hidden',
            border: `4px solid ${BRAND.accentLight}`,
            boxShadow: `0 14px 40px ${BRAND.accentGlow}`,
            backgroundColor: '#FFFFFF',
          }}
        >
          <Img
            src={staticFile('SITBAI.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
        <div>
          <div style={{ color: BRAND.text, fontSize: 54, fontWeight: 900, letterSpacing: 1 }}>
            SITBAI
          </div>
          <div style={{ color: BRAND.accentLight, fontSize: 26, fontWeight: 700 }}>
            Jaranwala Campus
          </div>
        </div>
      </div>

      {/* Location Card */}
      <div
        style={{
          scale: interpolate(locSpring, [0, 1], [0.85, 1]),
          opacity: locSpring,
          width: '100%',
          maxWidth: 880,
          backgroundColor: BRAND.cardBg,
          border: `2px solid ${BRAND.cardBorder}`,
          borderRadius: 34,
          padding: '32px 38px',
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          boxShadow: '0 22px 54px rgba(0, 0, 0, 0.45)',
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 28,
            background: `linear-gradient(135deg, ${BRAND.accent} 0%, #15803D 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <MapPin size={62} color="#FFFFFF" strokeWidth={2.3} />
        </div>
        <div style={{ zIndex: 20 }}>
          <div style={{ color: BRAND.text, fontSize: 38, fontWeight: 900, lineHeight: 1.15 }}>
            Malik Plaza, 2nd Floor
          </div>
          <div style={{ color: BRAND.muted, fontSize: 25, fontWeight: 600, marginTop: 6 }}>
            Opp. Food Shod, Circular Road, Jaranwala
          </div>
        </div>
      </div>

      {/* Contact Card */}
      <div
        style={{
          scale: interpolate(contactSpring, [0, 1], [0.85, 1]),
          opacity: contactSpring,
          width: '100%',
          maxWidth: 880,
          backgroundColor: BRAND.cardBg,
          border: `2px solid ${BRAND.cardBorder}`,
          borderRadius: 34,
          padding: '32px 38px',
          display: 'flex',
          alignItems: 'center',
          gap: 28,
          boxShadow: '0 22px 54px rgba(0, 0, 0, 0.45)',
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 28,
            background: 'linear-gradient(135deg, #22C55E 0%, #059669 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <PhoneCall size={60} color="#FFFFFF" strokeWidth={2.3} />
        </div>
        <div style={{ zIndex: 20 }}>
          <div style={{ color: BRAND.text, fontSize: 36, fontWeight: 900, letterSpacing: 0.4 }}>
            0300-5101874 • 0301-9733324
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              color: BRAND.accentLight,
              fontSize: 26,
              fontWeight: 700,
              marginTop: 8,
            }}
          >
            <Globe size={26} color={BRAND.accentLight} />
            <span>sitbai.com</span>
          </div>
        </div>
      </div>

      {/* Pulsing Enroll Now CTA */}
      <div
        style={{
          opacity: ctaSpring,
          scale: interpolate(ctaSpring, [0, 1], [0.8, 1]) * ctaPulse,
          background: `linear-gradient(135deg, ${BRAND.accent} 0%, #22C55E 100%)`,
          borderRadius: 999,
          padding: '18px 52px',
          boxShadow: `0 18px 44px ${BRAND.accentGlow}`,
          marginTop: 6,
          zIndex: 25,
        }}
      >
        <span style={{ color: '#FFFFFF', fontSize: 32, fontWeight: 900, letterSpacing: 1.5 }}>
          ADMISSIONS OPEN • ENROLL NOW
        </span>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// MAIN COMPOSITION: SitbaiDmsVideo (1080x1080, 30fps, 720 frames = 24.0s)
// ---------------------------------------------------------------------------
const WHOOSH_FRAMES = [0, 155, 350, 455];
const POP_FRAMES = [10, 72, 92, 165, 210, 249, 272, 304, 362, 405, 470, 535, 580];

const DmsBgAudio: React.FC = () => {
  const frame = useCurrentFrame();

  // Duck bg beat while VO is speaking (0..625), swell slightly on outro, fade out at end
  const bgVolume = interpolate(
    frame,
    [0, 15, 620, 680, DMS_TOTAL_FRAMES],
    [0.08, 0.08, 0.08, 0.12, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return <Audio src={staticFile('audio/bg-beat-human.wav')} loop volume={bgVolume} />;
};

export const SitbaiDmsVideo: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.bg,
        fontFamily: `'Outfit', system-ui, -apple-system, sans-serif`,
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800;900&display=swap');`}
      </style>

      <HumanBackground
        totalFrames={DMS_TOTAL_FRAMES}
        backgroundColor={BRAND.bg}
        secondaryColor={BRAND.bgSecondary}
        accentColor={BRAND.accent}
        styleType="techGrid"
      />

      {/* Corner SITBAI Watermark for Scenes 1-3 (fades out cleanly before Scene 4 full logo) */}
      <HumanWatermark
        enabled
        brandName="SITBAI"
        badgeText="DMS Program"
        logoUrl="SITBAI.jpg"
        totalFrames={660}
      />

      {/* Overlapping Scenes — zero black frames */}
      <Sequence name="Scene 1: Hook & DMS" from={0} durationInFrames={165}>
        <Scene1AdmissionsHook />
      </Sequence>

      <Sequence name="Scene 2: 4-Skill Combo" from={155} durationInFrames={205}>
        <Scene2ComboSkills />
      </Sequence>

      <Sequence name="Scene 3: On-Site Only" from={350} durationInFrames={115}>
        <Scene3OnSiteOnly />
      </Sequence>

      <Sequence name="Scene 4: Location & Contact" from={455} durationInFrames={265}>
        <Scene4LocationContact />
      </Sequence>

      {/* English Voiceover */}
      <Audio src={staticFile('audio/dms-english-vo.mp3')} volume={1.0} />

      {/* Subtle Looping Background Beat */}
      <DmsBgAudio />

      {/* Smooth Transition & Icon Pop SFX */}
      {WHOOSH_FRAMES.map((f) => (
        <Sequence key={`whoosh-${f}`} name={`Whoosh @${f}`} from={f} durationInFrames={15}>
          <Audio src={staticFile('audio/whoosh.wav')} volume={0.3} />
        </Sequence>
      ))}

      {POP_FRAMES.map((f) => (
        <Sequence key={`pop-${f}`} name={`Pop @${f}`} from={f} durationInFrames={10}>
          <Audio src={staticFile('audio/pop.wav')} volume={0.26} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
