const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const {
  VideoProjectConfigSchema,
  RootPropsSchema,
  computeSceneTimeline,
  getDimensionsForAspect,
  getTotalFrames,
  SCENE_OVERLAP_FRAMES,
} = require('../.test-dist/types/video-schema');

const {
  createSceneByType,
  duplicateScene,
  deleteScene,
  reorderScenes,
  updateScene,
  validateProjectConfig,
} = require('../.test-dist/types/scene-utils');

const { DEFAULT_SITBAI_CONFIG } = require('../.test-dist/humanized/default-sitbai-config');
const {
  NEW_VIDEO_STARTER_CONFIG,
  GLASS_STARTER_CONFIG,
  NEON_CREATOR_CONFIG,
  ECOMMERCE_AD_CONFIG,
  REEL_9X16_CONFIG,
} = require('../.test-dist/humanized/preset-templates');

const ALL_PRESETS = [
  ['DEFAULT_SITBAI_CONFIG', DEFAULT_SITBAI_CONFIG],
  ['NEW_VIDEO_STARTER_CONFIG', NEW_VIDEO_STARTER_CONFIG],
  ['GLASS_STARTER_CONFIG', GLASS_STARTER_CONFIG],
  ['NEON_CREATOR_CONFIG', NEON_CREATOR_CONFIG],
  ['ECOMMERCE_AD_CONFIG', ECOMMERCE_AD_CONFIG],
  ['REEL_9X16_CONFIG', REEL_9X16_CONFIG],
];

const ALL_SCENE_TYPES = [
  'hook',
  'painPoints',
  'solution',
  'audience',
  'courses',
  'classes',
  'locationEnd',
  'customCard',
  'kineticTitle',
  'statsCounter',
  'beforeAfter',
  'testimonial',
  'splitVideoText',
  'deviceMockup',
  'audioWaveform',
];

test('getDimensionsForAspect returns exact dimensions for 1:1, 9:16, and 16:9', () => {
  assert.deepEqual(getDimensionsForAspect('1:1'), { width: 1080, height: 1080 });
  assert.deepEqual(getDimensionsForAspect('9:16'), { width: 1080, height: 1920 });
  assert.deepEqual(getDimensionsForAspect('16:9'), { width: 1920, height: 1080 });
});

test('computeSceneTimeline and getTotalFrames match with zero trailing blank frames', () => {
  const s1 = createSceneByType('kineticTitle', { id: 's1', durationFrames: 120 });
  const s2 = createSceneByType('statsCounter', { id: 's2', durationFrames: 150 });
  const s3 = createSceneByType('testimonial', { id: 's3', durationFrames: 100 });

  const timeline = computeSceneTimeline([s1, s2, s3]);
  assert.equal(timeline.length, 3);
  assert.equal(timeline[0].from, 0);
  assert.equal(timeline[0].end, 120);
  assert.equal(timeline[1].from, 120 - SCENE_OVERLAP_FRAMES);
  assert.equal(timeline[1].end, 270 - SCENE_OVERLAP_FRAMES);
  assert.equal(timeline[2].from, 270 - 2 * SCENE_OVERLAP_FRAMES);
  assert.equal(timeline[2].end, 370 - 2 * SCENE_OVERLAP_FRAMES);

  const cfg = { ...NEW_VIDEO_STARTER_CONFIG, scenes: [s1, s2, s3] };
  assert.equal(getTotalFrames(cfg), timeline[2].end);
});

test('all 15 scene types can be created and pass Zod validation', () => {
  assert.equal(ALL_SCENE_TYPES.length, 15);
  for (const type of ALL_SCENE_TYPES) {
    const scene = createSceneByType(type);
    assert.equal(scene.type, type);
    assert.ok(scene.id.length > 0);
    assert.ok(scene.durationFrames >= 30);
  }
});

test('scene CRUD: duplicate, reorder, update, and delete (enforcing min 1)', () => {
  const s1 = createSceneByType('kineticTitle', { id: 'a', durationFrames: 90 });
  const s2 = createSceneByType('statsCounter', { id: 'b', durationFrames: 120 });

  const duplicated = duplicateScene([s1, s2], 0);
  assert.equal(duplicated.length, 3);
  assert.equal(duplicated[1].type, 'kineticTitle');
  assert.notEqual(duplicated[1].id, 'a');

  const reordered = reorderScenes(duplicated, 0, 2);
  assert.equal(reordered[2].id, 'a');

  const updated = updateScene(reordered, 0, { durationFrames: 180 });
  assert.equal(updated[0].durationFrames, 180);

  const afterDelete = deleteScene(updated, 1);
  assert.equal(afterDelete.length, 2);

  // Deleting down to 1 must keep the last scene
  const oneLeft = deleteScene(afterDelete, 0);
  assert.equal(oneLeft.length, 1);
  const stillOne = deleteScene(oneLeft, 0);
  assert.equal(stillOne.length, 1);
});

test('all 6 preset configs pass VideoProjectConfigSchema and RootPropsSchema', () => {
  for (const [name, cfg] of ALL_PRESETS) {
    const res = validateProjectConfig(cfg);
    assert.equal(res.valid, true, `${name} failed validation: ${res.errors.join('; ')}`);

    const rootRes = RootPropsSchema.safeParse({ config: cfg, aspectRatio: '16:9' });
    assert.equal(rootRes.success, true, `${name} failed RootPropsSchema`);
  }
});

test('validateProjectConfig rejects invalid configs cleanly', () => {
  const bad = { ...NEW_VIDEO_STARTER_CONFIG, scenes: [] };
  const res = validateProjectConfig(bad);
  assert.equal(res.valid, false);
  assert.ok(res.errors.length > 0);
});

test('all public media and audio files referenced by presets exist on disk', () => {
  const publicDir = path.join(__dirname, '..', 'public');
  const checkPath = (rel, context) => {
    if (!rel || rel.startsWith('http://') || rel.startsWith('https://')) return;
    const full = path.join(publicDir, rel);
    assert.ok(fs.existsSync(full), `Missing asset "${rel}" referenced in ${context}`);
  };

  for (const [name, cfg] of ALL_PRESETS) {
    checkPath(cfg.theme.watermark.logoUrl, `${name}.watermark.logoUrl`);
    checkPath(cfg.audio.voiceoverUrl, `${name}.audio.voiceoverUrl`);
    if (cfg.audio.bgBeatEnabled) checkPath(cfg.audio.bgBeatUrl, `${name}.audio.bgBeatUrl`);

    for (const s of cfg.scenes) {
      if ('imageUrl' in s) checkPath(s.imageUrl, `${name}.${s.id}.imageUrl`);
      if ('videoUrl' in s) checkPath(s.videoUrl, `${name}.${s.id}.videoUrl`);
      if ('femaleVideoUrl' in s) checkPath(s.femaleVideoUrl, `${name}.${s.id}.femaleVideoUrl`);
      if ('mediaUrl' in s) checkPath(s.mediaUrl, `${name}.${s.id}.mediaUrl`);
      if ('avatarUrl' in s) checkPath(s.avatarUrl, `${name}.${s.id}.avatarUrl`);
      if ('logoUrl' in s) checkPath(s.logoUrl, `${name}.${s.id}.logoUrl`);
      if ('mapVideoUrl' in s) checkPath(s.mapVideoUrl, `${name}.${s.id}.mapVideoUrl`);
      if ('addressVideoUrl' in s) checkPath(s.addressVideoUrl, `${name}.${s.id}.addressVideoUrl`);
      if ('certificateImg' in s) checkPath(s.certificateImg, `${name}.${s.id}.certificateImg`);
      if ('slides' in s) {
        for (const sl of s.slides) checkPath(sl.img, `${name}.${s.id}.slide.img`);
      }
      if ('clips' in s) {
        for (const cl of s.clips) checkPath(cl.src, `${name}.${s.id}.clip.src`);
      }
    }
  }
});
