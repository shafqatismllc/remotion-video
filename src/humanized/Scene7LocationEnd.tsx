import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { z } from 'zod';
import { LocationEndSceneSchema } from '../types/video-schema';
import { resolveMediaSrc } from './media-utils';
import { MotionCard, MotionPill } from './MotionWidgets';
import { useResponsiveLayout } from './useResponsiveLayout';
import { WindowFrame } from './WindowFrame';

export type LocationEndSceneProps = z.infer<typeof LocationEndSceneSchema>;

export const Scene7LocationEnd: React.FC<{ data?: Partial<LocationEndSceneProps> }> = ({ data }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { stagePadding, squareMediaSize, isPortrait, isLandscape, maxContentWidth } = useResponsiveLayout();

  const durationFrames = data?.durationFrames ?? 595;
  const mapVideoUrl = data?.mapVideoUrl ?? 'media/map-sitbai.mp4';
  const mapLabel = data?.mapLabel ?? 'Google Maps • SITBAI Jaranwala';
  const mapTitle = data?.mapTitle ?? 'Visit SITBAI Jaranwala';
  const addressVideoUrl = data?.addressVideoUrl ?? 'media/address-walk.mp4';
  const addressLabel = data?.addressLabel ?? 'Circular Road';
  const addressTitle = data?.addressTitle ?? 'Malik Plaza, 2nd Floor';
  const addressSub = data?.addressSub ?? 'Opp. Food Shod Restaurant, Circular Road, Jaranwala';
  const endHeadline = data?.endHeadline ?? 'Aaj Seekhein... Kal Kamayein...';
  const endSub = data?.endSub ?? 'Aur Apna Mustaqbil Khud Banayein!';
  const logoUrl = data?.logoUrl ?? 'SITBAI.jpg';
  const ctaText = data?.ctaText ?? 'ADMISSIONS OPEN • WHATSAPP';
  const phoneNumbers = data?.phoneNumbers ?? '03005101874 • 03019733324';
  const scheduleBadge = data?.scheduleBadge ?? 'Morning • Evening • Weekend';
  const websiteText = data?.websiteText ?? 'sitbai.com';

  const phase1Dur = Math.floor(durationFrames * 0.27);
  const phase2Start = Math.max(20, phase1Dur - 5);
  const phase2Dur = Math.floor(durationFrames * 0.4);
  const phase3Start = phase2Start + phase2Dur - 5;
  const phase3Dur = Math.max(40, durationFrames - phase3Start);

  const enterOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const endSpring = spring({
    frame: Math.max(0, frame - phase3Start - 5),
    fps,
    config: { damping: 13, stiffness: 115 },
  });

  return (
    <AbsoluteFill style={{ opacity: enterOpacity, zIndex: 10 }}>
      <Sequence from={0} durationInFrames={phase1Dur}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            gap: 20,
            padding: stagePadding,
            opacity: interpolate(frame, [Math.max(10, phase1Dur - 15), phase1Dur], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            }),
          }}
        >
          <WindowFrame label={mapLabel} width={squareMediaSize} height={squareMediaSize}>
            <OffthreadVideo
              src={resolveMediaSrc(mapVideoUrl)}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </WindowFrame>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
            <MotionPill icon="mapPin" label={mapTitle} delay={12} />
            <MotionPill icon="clock" label={scheduleBadge} delay={45} />
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={phase2Start} durationInFrames={phase2Dur}>
        <AbsoluteFill
          style={{
            flexDirection: isPortrait ? 'column' : 'row',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 32,
            padding: stagePadding,
            opacity:
              interpolate(frame, [phase2Start, phase2Start + 13], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }) *
              interpolate(frame, [phase3Start - 10, phase3Start + 5], [1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
          }}
        >
          <WindowFrame
            label={addressLabel}
            width={isPortrait ? 460 : 360}
            height={isPortrait ? 680 : isLandscape ? 580 : 640}
          >
            <OffthreadVideo
              src={resolveMediaSrc(addressVideoUrl)}
              muted
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </WindowFrame>

          <div
            style={{
              flex: isPortrait ? undefined : 1,
              width: isPortrait ? '100%' : undefined,
              maxWidth: isLandscape ? 820 : undefined,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
            }}
          >
            <MotionCard icon="mapPin" title={addressTitle} subtitle="Campus Building" delay={12} />
            <MotionCard icon="sparkles" title="Easy Landmark" subtitle={addressSub} delay={45} />
            <MotionCard icon="rocket" title={websiteText} subtitle="Visit Today!" delay={80} />
          </div>
        </AbsoluteFill>
      </Sequence>

      <Sequence from={phase3Start} durationInFrames={phase3Dur}>
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: stagePadding,
            opacity: interpolate(frame, [phase3Start, phase3Start + 15], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <Interactive.Div
            name="End Card"
            style={{
              width: '100%',
              maxWidth: maxContentWidth,
              backgroundColor: '#FFFFFF',
              border: '1.5px solid #E2E8F0',
              borderRadius: 30,
              padding: '36px 34px',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              scale: interpolate(endSpring, [0, 1], [0.92, 1]),
            }}
          >
            <Img
              name="Brand Logo"
              src={resolveMediaSrc(logoUrl)}
              style={{ width: 170, height: 170, objectFit: 'contain', marginBottom: 16 }}
            />

            <Interactive.H2
              name="End Headline"
              style={{
                color: '#0F172A',
                fontSize: 36,
                fontWeight: 800,
                lineHeight: 1.2,
                margin: '0 0 10px 0',
              }}
            >
              {endHeadline}
            </Interactive.H2>
            <Interactive.P
              name="End Subheadline"
              style={{
                color: '#475569',
                fontSize: 21,
                fontWeight: 600,
                margin: '0 0 22px 0',
              }}
            >
              {endSub}
            </Interactive.P>

            <Interactive.Div
              name="CTA & Phone Box"
              style={{
                backgroundColor: '#ECFDF5',
                border: '1.5px solid #86EFAC',
                borderRadius: 18,
                padding: '14px 28px',
                width: '100%',
                marginBottom: 16,
              }}
            >
              <Interactive.Div
                name="CTA Label"
                style={{
                  color: '#15803D',
                  fontSize: 16,
                  fontWeight: 800,
                  marginBottom: 4,
                  fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
                }}
              >
                {ctaText}
              </Interactive.Div>
              <Interactive.Div
                name="Phone Numbers"
                style={{
                  color: '#0F172A',
                  fontSize: 28,
                  fontWeight: 900,
                  letterSpacing: 1.1,
                }}
              >
                {phoneNumbers}
              </Interactive.Div>
            </Interactive.Div>

            <Interactive.Div
              name="Campus Address"
              style={{
                color: '#334155',
                fontSize: 20,
                fontWeight: 600,
                lineHeight: 1.4,
                marginBottom: 22,
                fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
              }}
            >
              {addressSub}
            </Interactive.Div>

            <Interactive.Div
              name="Website CTA Button"
              style={{
                backgroundColor: '#16A34A',
                color: '#FFFFFF',
                fontSize: 28,
                fontWeight: 800,
                padding: '14px 46px',
                borderRadius: 999,
                boxShadow: '0 10px 26px rgba(22, 163, 74, 0.3)',
              }}
            >
              {websiteText}
            </Interactive.Div>
          </Interactive.Div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
