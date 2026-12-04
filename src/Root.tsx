import React from 'react';
import { CalculateMetadataFunction, Composition } from 'remotion';
import { z } from 'zod';
import { DEFAULT_SITBAI_CONFIG } from './humanized/default-sitbai-config';
import { HumanizedCourseVideo } from './humanized/HumanizedCourseVideo';
import { DMS_FPS, DMS_TOTAL_FRAMES, SitbaiDmsVideo } from './dms/SitbaiDmsVideo';
import {
  ECOMMERCE_AD_CONFIG,
  GLASS_STARTER_CONFIG,
  NEON_CREATOR_CONFIG,
  NEW_VIDEO_STARTER_CONFIG,
  REEL_9X16_CONFIG,
} from './humanized/preset-templates';
import {
  AspectRatioSchema,
  getDimensionsForAspect,
  getTotalFrames,
  RootPropsSchema,
  VideoProjectConfig,
} from './types/video-schema';

function makeMeta(
  fallback: VideoProjectConfig
): CalculateMetadataFunction<z.input<typeof RootPropsSchema>> {
  return ({ props }) => {
    const cfg = (props?.config ?? fallback) as VideoProjectConfig;
    const ratio = props?.aspectRatio ?? cfg.aspectRatio ?? fallback.aspectRatio;
    const dims = getDimensionsForAspect(ratio);
    return {
      durationInFrames: getTotalFrames(cfg),
      fps: cfg.fps || 30,
      width: dims.width,
      height: dims.height,
    };
  };
}

const DmsPropsSchema = z.object({
  aspectRatio: AspectRatioSchema.optional(),
});

const makeDmsMeta: CalculateMetadataFunction<z.input<typeof DmsPropsSchema>> = ({ props }) => {
  const dims = getDimensionsForAspect(props?.aspectRatio ?? '1:1');
  return {
    durationInFrames: DMS_TOTAL_FRAMES,
    fps: DMS_FPS,
    width: dims.width,
    height: dims.height,
  };
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SitbaiDmsProgram1x1"
        component={SitbaiDmsVideo}
        schema={DmsPropsSchema}
        durationInFrames={DMS_TOTAL_FRAMES}
        fps={DMS_FPS}
        width={1080}
        height={1080}
        defaultProps={{ aspectRatio: '1:1' }}
        calculateMetadata={makeDmsMeta}
      />
      <Composition
        id="SitbaiHumanizedVideo"
        component={HumanizedCourseVideo}
        schema={RootPropsSchema}
        durationInFrames={getTotalFrames(DEFAULT_SITBAI_CONFIG)}
        fps={DEFAULT_SITBAI_CONFIG.fps}
        width={1080}
        height={1080}
        defaultProps={{ config: DEFAULT_SITBAI_CONFIG }}
        calculateMetadata={makeMeta(DEFAULT_SITBAI_CONFIG)}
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
        calculateMetadata={makeMeta(NEW_VIDEO_STARTER_CONFIG)}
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
        calculateMetadata={makeMeta(GLASS_STARTER_CONFIG)}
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
        calculateMetadata={makeMeta(NEON_CREATOR_CONFIG)}
      />
      <Composition
        id="EcommerceProductAd"
        component={HumanizedCourseVideo}
        schema={RootPropsSchema}
        durationInFrames={getTotalFrames(ECOMMERCE_AD_CONFIG)}
        fps={ECOMMERCE_AD_CONFIG.fps}
        width={1080}
        height={1080}
        defaultProps={{ config: ECOMMERCE_AD_CONFIG }}
        calculateMetadata={makeMeta(ECOMMERCE_AD_CONFIG)}
      />
      <Composition
        id="Reel9x16Shorts"
        component={HumanizedCourseVideo}
        schema={RootPropsSchema}
        durationInFrames={getTotalFrames(REEL_9X16_CONFIG)}
        fps={REEL_9X16_CONFIG.fps}
        width={1080}
        height={1920}
        defaultProps={{ config: REEL_9X16_CONFIG }}
        calculateMetadata={makeMeta(REEL_9X16_CONFIG)}
      />
    </>
  );
};
