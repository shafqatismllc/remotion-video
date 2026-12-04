import React from 'react';
import { AbsoluteFill, Audio, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { computeSceneTimeline, getTotalFrames, VideoProjectConfig } from '../types/video-schema';
import { CaptionBar } from './CaptionBar';
import { DEFAULT_SITBAI_CONFIG } from './default-sitbai-config';
import { HumanBackground } from './HumanBackground';
import { HumanWatermark } from './HumanWatermark';
import { resolveMediaSrc } from './media-utils';
import {
  SceneAudioWaveform,
  SceneBeforeAfter,
  SceneDeviceMockup,
  SceneKineticTitle,
  SceneSplitVideoText,
  SceneStatsCounter,
  SceneTestimonial,
} from './NewScenes';
import { Scene1Hook } from './Scene1Hook';
import { Scene2PainPoints } from './Scene2PainPoints';
import { Scene3Solution } from './Scene3Solution';
import { Scene4Audience } from './Scene4Audience';
import { Scene5Courses } from './Scene5Courses';
import { Scene6Classes } from './Scene6Classes';
import { Scene7LocationEnd } from './Scene7LocationEnd';
import { Scene8CustomCard } from './Scene8CustomCard';
import { VideoThemeProvider } from './ThemeContext';

const DuckedBgAudio: React.FC<{
  src: string;
  baseVolume: number;
  totalFrames: number;
}> = ({ src, baseVolume, totalFrames }) => {
  const frame = useCurrentFrame();
  const fadeOutStart = Math.max(0, totalFrames - 30);
  const vol = interpolate(frame, [0, 12, fadeOutStart, totalFrames], [0, baseVolume, baseVolume, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <Audio src={resolveMediaSrc(src)} loop volume={vol} />;
};

export interface HumanizedCourseVideoProps {
  config?: VideoProjectConfig;
}

export const HumanizedCourseVideo: React.FC<HumanizedCourseVideoProps> = ({
  config = DEFAULT_SITBAI_CONFIG,
}) => {
  const totalFrames = getTotalFrames(config);
  const timeline = computeSceneTimeline(config.scenes);

  const googleFontParam = encodeURIComponent(config.theme.fontFamily || 'DynaPuff').replace(/%20/g, '+');
  const effectiveBgVolume =
    config.audio.audioDucking && config.audio.voiceoverUrl
      ? config.audio.bgBeatVolume * 0.65
      : config.audio.bgBeatVolume;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: config.theme.backgroundColor,
        fontFamily: `'${config.theme.fontFamily}', system-ui, sans-serif`,
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=${googleFontParam}:wght@500;700;800&display=swap');`}
      </style>

      <HumanBackground
        totalFrames={totalFrames}
        backgroundColor={config.theme.backgroundColor}
        secondaryColor={config.theme.secondaryColor}
        accentColor={config.theme.accentColor}
        styleType={config.theme.background?.style ?? 'techGrid'}
        customMediaUrl={config.theme.background?.customMediaUrl ?? ''}
        customMediaType={config.theme.background?.customMediaType ?? 'image'}
        blurPx={config.theme.background?.blurPx ?? 0}
        overlayOpacity={config.theme.background?.overlayOpacity ?? 0.45}
      />

      <VideoThemeProvider
        value={{
          cardStyle: config.theme.cardStyle ?? 'cleanWhite',
          frameStyle: config.theme.frameStyle ?? 'macWindow',
          accentColor: config.theme.accentColor ?? '#52A631',
        }}
      >
      <HumanWatermark
        enabled={config.theme.watermark.enabled}
        brandName={config.theme.watermark.brandName}
        badgeText={config.theme.watermark.badgeText}
        logoUrl={config.theme.watermark.logoUrl}
        totalFrames={totalFrames}
      />

      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 10,
        }}
      >
        {timeline.map(({ scene, from }) => (
          <Sequence
            key={scene.id}
            name={`${scene.type.toUpperCase()} (${scene.id})`}
            from={from}
            durationInFrames={scene.durationFrames}
          >
            {scene.type === 'hook' && <Scene1Hook data={scene} />}
            {scene.type === 'painPoints' && <Scene2PainPoints data={scene} />}
            {scene.type === 'solution' && <Scene3Solution data={scene} />}
            {scene.type === 'audience' && <Scene4Audience data={scene} />}
            {scene.type === 'courses' && <Scene5Courses data={scene} />}
            {scene.type === 'classes' && <Scene6Classes data={scene} />}
            {scene.type === 'locationEnd' && <Scene7LocationEnd data={scene} />}
            {scene.type === 'customCard' && <Scene8CustomCard data={scene} />}
            {scene.type === 'kineticTitle' && <SceneKineticTitle data={scene} />}
            {scene.type === 'statsCounter' && <SceneStatsCounter data={scene} />}
            {scene.type === 'beforeAfter' && <SceneBeforeAfter data={scene} />}
            {scene.type === 'testimonial' && <SceneTestimonial data={scene} />}
            {scene.type === 'splitVideoText' && <SceneSplitVideoText data={scene} />}
            {scene.type === 'deviceMockup' && <SceneDeviceMockup data={scene} />}
            {scene.type === 'audioWaveform' && <SceneAudioWaveform data={scene} />}
          </Sequence>
        ))}
      </AbsoluteFill>

      <CaptionBar
        enabled={config.captionsStyle?.enabled ?? false}
        captions={config.captions}
        totalFrames={totalFrames}
        fontSize={config.captionsStyle?.fontSize ?? 30}
        bottomOffset={config.captionsStyle?.bottomOffset ?? 28}
        highlightColor={config.captionsStyle?.highlightColor ?? '#86EFAC'}
        fontFamily={`'${config.theme.fontFamily}', system-ui, sans-serif`}
      />

      {config.audio.voiceoverUrl ? (
        <Audio
          src={resolveMediaSrc(config.audio.voiceoverUrl)}
          volume={config.audio.voiceoverVolume}
        />
      ) : null}

      {config.audio.bgBeatEnabled && config.audio.bgBeatUrl ? (
        <DuckedBgAudio
          src={config.audio.bgBeatUrl}
          baseVolume={effectiveBgVolume}
          totalFrames={totalFrames}
        />
      ) : null}

      {config.audio.sfxEnabled &&
        config.audio.whooshFrames
          .filter((f) => f >= 0 && f < totalFrames)
          .map((frame) => (
            <Sequence key={`whoosh-${frame}`} name={`Whoosh @${frame}`} from={frame} durationInFrames={15}>
              <Audio src={resolveMediaSrc('audio/whoosh.wav')} volume={0.32} />
            </Sequence>
          ))}

      {config.audio.sfxEnabled &&
        config.audio.popFrames
          .filter((f) => f >= 0 && f < totalFrames)
          .map((frame) => (
            <Sequence key={`pop-${frame}`} name={`Pop @${frame}`} from={frame} durationInFrames={10}>
              <Audio src={resolveMediaSrc('audio/pop.wav')} volume={0.28} />
            </Sequence>
          ))}
      </VideoThemeProvider>
    </AbsoluteFill>
  );
};
