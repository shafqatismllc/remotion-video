import {
  AudienceSceneSchema,
  AudioWaveformSceneSchema,
  BeforeAfterSceneSchema,
  ClassesSceneSchema,
  CoursesSceneSchema,
  CustomCardSceneSchema,
  DeviceMockupSceneSchema,
  HookSceneSchema,
  KineticTitleSceneSchema,
  LocationEndSceneSchema,
  PainPointsSceneSchema,
  SceneConfig,
  SolutionSceneSchema,
  SplitVideoTextSceneSchema,
  StatsCounterSceneSchema,
  TestimonialSceneSchema,
  VideoProjectConfig,
  VideoProjectConfigSchema,
} from './video-schema';

export type SceneType = SceneConfig['type'];

let idCounter = 1;

function nextSceneId(type: SceneType): string {
  idCounter += 1;
  return `${type}-${Date.now().toString(36)}-${idCounter}`;
}

/**
 * Creates a valid scene configuration with sensible defaults for any of the 15 scene types.
 */
export function createSceneByType(
  type: SceneType,
  overrides: Record<string, unknown> = {}
): SceneConfig {
  const id = typeof overrides.id === 'string' && overrides.id ? overrides.id : nextSceneId(type);
  const base = { ...overrides, id, type };

  switch (type) {
    case 'hook':
      return HookSceneSchema.parse({
        headline: 'Digital Skills Growth',
        subheadline: '+100% Practical',
        ...base,
      });
    case 'painPoints':
      return PainPointsSceneSchema.parse({
        items: [
          { tag: 'CAREER', text: 'Ready to upgrade your career?', icon: 'Briefcase', delay: 5 },
          { tag: 'INCOME', text: 'Build a sustainable online income', icon: 'Wallet', delay: 45 },
        ],
        ...base,
      });
    case 'solution':
      return SolutionSceneSchema.parse(base);
    case 'audience':
      return AudienceSceneSchema.parse({
        slides: [
          { label: 'Students', sub: 'Learn practical digital skills', icon: 'award', img: 'media/el-1-student.png' },
          { label: 'Professionals', sub: 'Scale your career & income', icon: 'dollar', img: 'media/el-2-job.png' },
        ],
        ...base,
      });
    case 'courses':
      return CoursesSceneSchema.parse({
        slides: [
          { title: 'Digital Marketing', subtitle: 'Meta Ads, Google Ads & Funnels', icon: 'rocket', img: 'media/course-dm.png' },
          { title: 'AI Automation', subtitle: 'Smart Workflows & AI Agents', icon: 'sparkles', img: 'media/course-ai.png' },
        ],
        ...base,
      });
    case 'classes':
      return ClassesSceneSchema.parse({
        clips: [
          {
            src: 'media/class-male-2.mp4',
            type: 'video',
            label: 'Live Lab',
            title: 'Practical Training',
            sub: 'Hands-on mentorship',
            icon: 'laptop',
          },
        ],
        ...base,
      });
    case 'locationEnd':
      return LocationEndSceneSchema.parse(base);
    case 'customCard':
      return CustomCardSceneSchema.parse(base);
    case 'kineticTitle':
      return KineticTitleSceneSchema.parse(base);
    case 'statsCounter':
      return StatsCounterSceneSchema.parse(base);
    case 'beforeAfter':
      return BeforeAfterSceneSchema.parse(base);
    case 'testimonial':
      return TestimonialSceneSchema.parse(base);
    case 'splitVideoText':
      return SplitVideoTextSceneSchema.parse(base);
    case 'deviceMockup':
      return DeviceMockupSceneSchema.parse(base);
    case 'audioWaveform':
      return AudioWaveformSceneSchema.parse(base);
  }
}

/**
 * Duplicates a scene at the given index and inserts the copy immediately after it with a new ID.
 */
export function duplicateScene(scenes: SceneConfig[], index: number): SceneConfig[] {
  if (index < 0 || index >= scenes.length) return scenes;
  const original = scenes[index];
  const copy: SceneConfig = {
    ...structuredClone(original),
    id: `${original.id}-copy-${idCounter++}`,
  };
  const next = [...scenes];
  next.splice(index + 1, 0, copy);
  return next;
}

/**
 * Deletes a scene at the given index while enforcing at least 1 scene remains.
 */
export function deleteScene(scenes: SceneConfig[], index: number): SceneConfig[] {
  if (scenes.length <= 1 || index < 0 || index >= scenes.length) return scenes;
  return scenes.filter((_, idx) => idx !== index);
}

/**
 * Reorders scenes by moving an item from `fromIndex` to `toIndex`.
 */
export function reorderScenes(
  scenes: SceneConfig[],
  fromIndex: number,
  toIndex: number
): SceneConfig[] {
  if (
    fromIndex === toIndex ||
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= scenes.length ||
    toIndex >= scenes.length
  ) {
    return scenes;
  }
  const next = [...scenes];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

/**
 * Updates a scene at `index` and validates the updated scene against its Zod schema.
 */
export function updateScene<T extends SceneConfig>(
  scenes: SceneConfig[],
  index: number,
  patch: Partial<T>
): SceneConfig[] {
  if (index < 0 || index >= scenes.length) return scenes;
  const merged = { ...scenes[index], ...patch } as SceneConfig;
  const validated = createSceneByType(merged.type, merged);
  const next = [...scenes];
  next[index] = validated;
  return next;
}

export interface ValidationResult {
  valid: boolean;
  config?: VideoProjectConfig;
  errors: string[];
}

/**
 * Validates a full VideoProjectConfig with Zod and returns human-readable error strings.
 */
export function validateProjectConfig(input: unknown): ValidationResult {
  const parsed = VideoProjectConfigSchema.safeParse(input);
  if (parsed.success) {
    return { valid: true, config: parsed.data, errors: [] };
  }
  return {
    valid: false,
    errors: parsed.error.issues.map(
      (issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`
    ),
  };
}
