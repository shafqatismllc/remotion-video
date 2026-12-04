# Remotion Video Studio (`remotion-video`)

A code-based, 100% editable **AI & Humanized Motion Graphics Video Studio** built with **Remotion**, **React 19**, **TypeScript**, **Zod**, and **Lucide Icons (`1,500+` icons)**.

Every headline, card, icon, tag, color, Google Font, clip, voiceover, background beat, and transition is driven by a typed JSON schema (`VideoProjectConfig`) and wrapped with Remotion's **`Interactive`** API — so you can **click directly on elements in the preview canvas** or edit everything in the **Remotion Studio Props panel**.

---

## Table of Contents
1. [How All Packages Work Together](#1-how-all-packages-work-together)
2. [How Remotion Works Under the Hood](#2-how-remotion-works-under-the-hood)
3. [Quick Start & Running Studio](#3-quick-start--running-studio)
4. [How to Use the Visual Studio (Click-to-Edit & Props)](#4-how-to-use-the-visual-studio-click-to-edit--props)
5. [How to Create a New Remotion Video](#5-how-to-create-a-new-remotion-video)
6. [All 15 Scene Templates](#6-all-15-scene-templates)
7. [1,500+ Icons, Tags, Fonts & Audio](#7-1500-icons-tags-fonts--audio)
8. [Rendering `.mp4` Videos & Batch Export](#8-rendering-mp4-videos--batch-export)
9. [Project Structure & Scripts](#9-project-structure--scripts)
10. [Troubleshooting (Windows & Remotion)](#10-troubleshooting-windows--remotion)

---

## 1. How All Packages Work Together

| Package | Version | Role & How It Works in This Project |
|---|---|---|
| **`remotion`** | `^4.0.548` | Core video engine. Provides `<Composition>`, `<Sequence>`, `<AbsoluteFill>`, `<Img>`, `<OffthreadVideo>`, `<Audio>`, `useCurrentFrame()`, `useVideoConfig()`, `spring()`, `interpolate()`, and `Interactive.*` canvas-editable elements. |
| **`@remotion/cli`** | `^4.0.548` | Powers `remotion studio` (live browser editor on `http://localhost:3000`) and `remotion render` (bundles with Webpack, renders every frame in headless Chromium, and muxes audio/video via FFmpeg). |
| **`@remotion/zod-types`** | `^4.0.548` | Provides `zColor()` so color fields in `src/types/video-schema.ts` render as native **visual color pickers** inside Remotion Studio. |
| **`zod`** | `^4.1.13` | Defines `RootPropsSchema` and `VideoProjectConfigSchema`. Remotion Studio reads this schema to auto-generate dropdowns, sliders, toggles, arrays (`+ Add` / `Delete`), and validation in the Right Sidebar. |
| **`lucide-react`** | Latest | Supplies **1,500+ vector icons** (`icons` registry). `WidgetIcon` in `src/humanized/MotionWidgets.tsx` resolves any PascalCase, camelCase, kebab-case, or legacy alias icon name dynamically. |
| **`react` & `react-dom`** | `^19.3.1` | Renders every video frame deterministically as a pure React component tree. |
| **`msedge-tts`** | `^2.1.1` | Microsoft Edge neural Text-to-Speech package (available for generating free Urdu/English `.mp3` voiceovers into `audio/` or `public/audio/`). |
| **`typescript`** | `^5.8.0` | Enforces strict type safety across all scenes, schemas, and props (`npx tsc --noEmit`). |

---

## 2. How Remotion Works Under the Hood

1. **Entrypoint (`src/index.ts`):** Calls `registerRoot(RemotionRoot)` from `remotion`.
2. **Root Registry (`src/Root.tsx`):** Declares `<Composition>` entries (`SitbaiHumanizedVideo` and `NewVideoStarter`) with:
   - `schema={RootPropsSchema}` → unlocks the Visual Props Editor in Studio.
   - `calculateMetadata()` → dynamically computes `width`, `height`, `fps`, and `durationInFrames` from `aspectRatio` (`1:1`, `9:16`, `16:9`) and the sum of `scenes[].durationFrames`.
3. **Frame-by-Frame Determinism (`src/humanized/HumanizedCourseVideo.tsx`):**
   - At `30 fps`, an 82-second video has `2,460` frames (`0` to `2459`).
   - On every frame, `useCurrentFrame()` returns the exact frame index.
   - `spring({ frame, fps, config })` and `interpolate(frame, inputRange, outputRange)` compute smooth, natural motion (scale, translate, opacity, counters, waveforms) with zero CSS keyframe jitter.
4. **Sequences (`<Sequence>`):** Each scene is placed on the timeline with a 10-frame crossfade overlap and labeled (`HOOK`, `PAINPOINTS`, `Whoosh @235`, etc.) so it appears cleanly in Studio's bottom timeline.
5. **Final Export (`remotion render`):** Headless Chromium captures every frame in parallel, and **FFmpeg** encodes H.264 video + mixed audio tracks (`voiceover` + ducked `bgBeat` + `whoosh`/`pop` SFX) into an `.mp4`.

---

## 3. Quick Start & Running Studio

### Prerequisites
- **Node.js** (v18+ / v20+ / v24+ LTS)
- **FFmpeg** installed and available in PATH (`ffmpeg -version`)
- **Git**

### Install & Launch
```bash
npm install
npm run studio
```
*(On Windows PowerShell if execution policy blocks `npm`, run `npm.cmd install` and `npm.cmd run studio`.)*

Studio opens at **`http://localhost:3000`**.

---

## 4. How to Use the Visual Studio (Click-to-Edit & Props)

### A. Click-to-Edit Directly on the Preview Canvas
Every major visual element—`MotionCard`, `MotionPill`, `MotionTag`, `WindowFrame`, `WidgetIcon`, `DeviceMockup`, `AudioWaveform`, `ProgressRing`, `GradientText`, Pain Cards, and End Card elements—is wrapped with Remotion's **`Interactive`** API and given a descriptive `name` (e.g., `Icon: smartphone`, `Card: Digital Skills`, `End Headline`).

- **Click any element on the video preview** → selects it with resize/move/rotate handles.
- **Drag / Resize / Rotate** directly on the canvas.
- **Edit text, colors, borders, or delete** the element from Studio's inspector.

### B. Edit Everything in the Right Sidebar (`Props` Tab)
- **`aspectRatio`:** Switch between `1:1` (`1080×1080`), `9:16` (`1080×1920`), and `16:9` (`1920×1080`).
- **`theme`:**
  - `backgroundColor` & `accentColor` (visual color pickers)
  - `fontFamily` dropdown (`DynaPuff`, `Poppins`, `Montserrat`, `Outfit`, `Space Grotesk`, `Plus Jakarta Sans`, `Bebas Neue` — auto-loaded from Google Fonts)
  - `watermark` (`enabled`, `brandName`, `badgeText`, `logoUrl`)
- **`captionsStyle` & `captions[]`:**
  - Toggle subtitles on/off (`captionsStyle.enabled`), adjust `fontSize`, `bottomOffset`, `highlightColor`, and add/edit timestamped cues (`startSec`, `endSec`, `text`, `highlight`).
- **`audio`:**
  - `voiceoverUrl`, `voiceoverVolume`, `bgBeatEnabled`, `bgBeatUrl`, `bgBeatVolume`, `audioDucking` (auto-lowers BGM to 65% when voiceover is set), `sfxEnabled`, `whooshFrames`, `popFrames`.
- **`scenes[]`:**
  - Expand any scene to edit its `durationFrames`, text, icons, tags, or media paths (`media/...` or `SITBAI.jpg`), or click **`+`** to add a new scene.

---

## 5. How to Create a New Remotion Video

### Method 1: Fast No-Code Way (Inside Remotion Studio)
1. Open `http://localhost:3000` and select **`NewVideoStarter`** in the left sidebar.
2. Open the **`Props`** tab on the right.
3. Choose your `aspectRatio` (`1:1`, `9:16`, or `16:9`), `theme` colors, and `fontFamily`.
4. Add/remove/reorder items in `scenes[]` (`kineticTitle`, `statsCounter`, `beforeAfter`, `testimonial`, `deviceMockup`, `audioWaveform`, etc.).
5. Render with `npx remotion render src/index.ts NewVideoStarter output/my-new-video.mp4`.

### Method 2: Create a Brand-New Composition in Code
1. **Create a Scene Component** in `src/humanized/MyNewScene.tsx`:
   ```tsx
   import React from 'react';
   import { AbsoluteFill, Interactive, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

   export const MyNewScene: React.FC<{ title: string }> = ({ title }) => {
     const frame = useCurrentFrame();
     const { fps } = useVideoConfig();
     const pop = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });

     return (
       <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', backgroundColor: '#040B14' }}>
         <Interactive.Div
           name="My Title"
           style={{
             color: '#FFFFFF',
             fontSize: 64,
             fontWeight: 900,
             scale: interpolate(pop, [0, 1], [0.85, 1]),
           }}
         >
           {title}
         </Interactive.Div>
       </AbsoluteFill>
     );
   };
   ```
2. **Register it in `src/Root.tsx`**:
   ```tsx
   <Composition
     id="MyNewVideo"
     component={MyNewScene}
     durationInFrames={150}
     fps={30}
     width={1080}
     height={1080}
     defaultProps={{ title: 'Hello Remotion!' }}
   />
   ```
3. Preview live in Studio (`http://localhost:3000`) and render:
   ```bash
   npx remotion render src/index.ts MyNewVideo output/my-new-video.mp4
   ```

---

## 6. All 15 Scene Templates

| Type | Description |
|---|---|
| `hook` | Opening attention hook with pills, 3 customizable `windowIcons`, animated bar chart, and `bottomCards` |
| `painPoints` | Staggered problem cards with editable `tag`, `text`, and any of 1,500+ Lucide `icon`s |
| `solution` | 3-phase solution image + live muted video lab showcases (all labels & clips editable) |
| `audience` | Rotating audience/persona cards (`Students`, `Job Holders`, `Business Owners`, etc.) |
| `courses` | Course / product showcase carousel |
| `classes` | Multi-clip video & image showcase |
| `locationEnd` | Map video, street walkthrough, editable `phoneNumbers`, `scheduleBadge`, `addressSub`, and End Card |
| `customCard` | General-purpose image/video window + pill + card |
| `kineticTitle` | Word-by-word spring pop headline, `tags[]`, typewriter subtitle, and floating CTA |
| `statsCounter` | Animated counting metrics (`0` → `2,500+`, `100%`, `96%`) |
| `beforeAfter` | Side-by-side `Before ✕` vs `After ✓` transformation comparison |
| `testimonial` | 5-star review card with quote, avatar, author name, and role |
| `splitVideoText` | Half-screen video/image + half-screen animated checklist and CTA |
| `deviceMockup` | iPhone or MacBook vector mockup with `GradientText` and circular `ProgressRing` |
| `audioWaveform` | Live animated `AudioWaveform` bars + speaker badge |

---

## 7. 1,500+ Icons, Tags, Fonts & Audio

- **Icons (`WidgetIcon`):** Pass **any `lucide-react` icon name** (e.g. `Flame`, `Crown`, `Zap`, `TrendingUp`, `Bot`, `Video`, `Mic`, `ShoppingBag`, `ShieldCheck`, `Star`, `Heart`, `Target`, `Globe`) or lowercase aliases (`sparkles`, `mapPin`, `dollar`, `laptop`, `users`, `award`, `rocket`, `check`, `clock`, `briefcase`, `wallet`, `chart`). Every icon is wrapped in `Interactive.Div` with `name="Icon: <name>"`.
- **Tags (`MotionTag` & `TAG_PRESETS`):** Use presets like `TRENDING`, `NEW`, `PRO TIP`, `HOT OFFER`, `AI POWERED`, `100% PRACTICAL`, `CERTIFIED`, `ADMISSIONS OPEN`, `VIRAL`, `FAST TRACK`, or any custom text.
- **Media Resolution (`resolveMediaSrc`):** Relative paths like `media/course-dm.png` resolve via Remotion's `staticFile()` from `public/`, while `https://...`, `/...`, `blob:`, and `data:` URLs load directly.

---

## 8. Rendering `.mp4` Videos & Batch Export

```bash
# 1. Render default SITBAI composition
npm run render

# 2. Render 1:1 SITBAI DMS Program composition
npm run render:dms

# 3. Render Starter composition
npx remotion render src/index.ts NewVideoStarter output/starter.mp4

# 4. Render with custom JSON props file or aspectRatio override
npx remotion render src/index.ts SitbaiHumanizedVideo output/custom.mp4 --props=my-props.json

# 5. Batch render all 3 aspect ratios (1:1, 9:16, 16:9)
npm run render:all
node scripts/render-all.js SitbaiDmsProgram1x1
node scripts/render-all.js NewVideoStarter 1:1,9:16

# 6. Typecheck & automated tests
npm run typecheck
npm test
```

---

## 9. Project Structure & Scripts

```text
remotion-video/
├── assets/                   # Raw source images, logos, and raw video clips
├── audio/                    # Raw voiceover and generated WAV SFX/beats
├── public/                   # Media & audio served by Remotion staticFile()
│   ├── media/                # Normalized muted H.264 30fps clips & images
│   └── audio/                # Active voiceover, bg-beat, whoosh.wav, pop.wav
├── rules/
│   └── learned-rules.md      # Visual hygiene rules (z-index, alignment, no black frames)
├── scripts/
│   ├── generate-audio.js     # Pure-Node PCM WAV synthesizer (120 BPM beat, whoosh, pop)
│   ├── generate-dms-vo.js    # Edge TTS English voiceover generator for DMS Program
│   ├── prepare-human-assets.js # FFmpeg script to mute (-an) and normalize raw clips to 30fps H.264
│   └── render-all.js         # Batch render helper for 1:1, 9:16, and 16:9
├── tests/
│   └── video-studio.test.js  # Automated test suite (schemas, timeline math, scene CRUD, assets)
├── src/
│   ├── index.ts              # Remotion registerRoot entrypoint
│   ├── Root.tsx              # Composition registry + Zod schema binding + aspectRatio override
│   ├── dms/
│   │   └── SitbaiDmsVideo.tsx # 1:1 / 9:16 / 16:9 24s DMS Program composition
│   ├── types/
│   │   ├── video-schema.ts   # Zod schemas, timeline math (computeSceneTimeline), & TS types
│   │   └── scene-utils.ts    # Scene creation, duplication, deletion, reordering & validation
│   └── humanized/
│       ├── AdvancedEffects.tsx   # AnimatedCounter, TypewriterText, KineticWordPop, GradientText, ProgressRing, AudioWaveform
│       ├── DeviceMockup.tsx      # iPhone & MacBook vector frames
│       ├── MotionWidgets.tsx     # WidgetIcon (1,500+ Lucide), MotionCard, MotionPill, MotionTag
│       ├── NewScenes.tsx         # kineticTitle, statsCounter, beforeAfter, testimonial, splitVideoText, deviceMockup, audioWaveform
│       ├── Scene1Hook.tsx .. Scene8CustomCard.tsx
│       ├── CaptionBar.tsx        # Word-by-word synced captions
│       ├── HumanBackground.tsx   # Animated grid + radial glow orbs
│       ├── HumanWatermark.tsx    # Top brand pill & badge
│       ├── HumanizedCourseVideo.tsx # Master timeline, dynamic font loader, looped ducked audio
│       ├── useResponsiveLayout.ts # Dynamic 1:1 / 9:16 / 16:9 layout helper
│       ├── default-sitbai-config.ts # Default SITBAI Jaranwala config
│       └── media-utils.ts        # staticFile / URL resolver
└── output/                   # Rendered .mp4 output directory
```

---

## 10. Troubleshooting (Windows & Remotion)

- **`npm.ps1 cannot be loaded` on Windows PowerShell:** Run `npm.cmd` and `npx.cmd` instead of `npm` and `npx`.
- **Typecheck before rendering:** Run `npx tsc --noEmit` to catch any schema or scene errors immediately.
- **Video clips with audio:** Always mute B-roll clips (`muted` on `<OffthreadVideo>` or `-an` via FFmpeg in `scripts/prepare-human-assets.js`) so they don't clash with the voiceover.
- **Visual hygiene (`rules/learned-rules.md`):** Keep text at higher `z-index` than overlays, avoid empty half-screens, and keep 10-frame crossfade overlaps between `<Sequence>` blocks so no black frames appear.
