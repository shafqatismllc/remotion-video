# Remotion Video Studio (`remotion-video`)

A code-based, fully editable motion-graphics video studio built with **Remotion**, **React**, **TypeScript**, **Zod**, and **Lucide Icons** (`1,500+` icons).

It includes two ready-to-use compositions:
- **`SitbaiHumanizedVideo`** — Full 82-second promotional video (`1:1` default, switchable to `9:16` or `16:9`).
- **`NewVideoStarter`** — Clean multi-purpose starter template showcasing kinetic titles, animated counters, before/after comparisons, testimonials, split-screen demos, device mockups, and audio waveforms.

---

## 1. Prerequisites

- **Node.js** (v18+ / v20+ / v24+ LTS)
- **FFmpeg** (for rendering `.mp4` and processing media clips)
- **Git**

Verify tools:
```bash
node -v
ffmpeg -version
```

---

## 2. Installation

```bash
npm install
```

*(On Windows PowerShell if `npm.ps1` is blocked, use `npm.cmd install` and `npm.cmd run studio`.)*

---

## 3. Open Remotion Studio (Visual Editor)

```bash
npm run studio
```

Open **`http://localhost:3000`** in your browser.

### How to Edit Visually in Studio
1. **Select a Composition (Left Sidebar):** Choose `SitbaiHumanizedVideo` or `NewVideoStarter`.
2. **Click Directly on the Preview Canvas:**
   - Cards, pills, tags, headlines, windows, device mockups, and waveforms use Remotion's `Interactive` components.
   - Click any element on the video canvas to **select, move, resize, rotate, edit styles/text, or delete** it.
3. **Edit Everything via the Props Panel (Right Sidebar → `Props`):**
   - **Aspect Ratio & FPS:** Switch between `1:1` (`1080×1080`), `9:16` (`1080×1920` Reels/Shorts), and `16:9` (`1920×1080` YouTube).
   - **Theme & Fonts:** Pick `backgroundColor` and `accentColor` with color pickers, choose a Google Font (`DynaPuff`, `Poppins`, `Montserrat`, `Outfit`, `Space Grotesk`, `Plus Jakarta Sans`, `Bebas Neue`), and toggle/customize the top Watermark.
   - **Captions (`captionsStyle` & `captions[]`):** Toggle subtitles on/off (`enabled`), adjust `fontSize`, `bottomOffset`, `highlightColor`, and add/edit caption cues (`startSec`, `endSec`, `text`, `highlight`).
   - **Audio & Ducking (`audio`):** Set `voiceoverUrl`, `voiceoverVolume`, `bgBeatEnabled`, `bgBeatVolume`, `audioDucking` (automatically lowers BGM when voiceover is active), `sfxEnabled`, `whooshFrames`, and `popFrames`.
   - **Scenes (`scenes[]`):** Edit any scene's `durationFrames`, text, images/videos, icons, or tags — or click **`+`** to add a new scene.

---

## 4. Available Scene Types (15 Templates)

| Scene Type | Best Used For |
|---|---|
| `hook` | Opening attention hook with pills, animated bar chart, and bottom feature cards |
| `painPoints` | Staggered problem/pain-point cards with tags and icons |
| `solution` | 3-phase solution + live muted video lab showcases |
| `audience` | Rotating audience/persona cards (`Students`, `Job Holders`, etc.) |
| `courses` | Course / product showcase carousel |
| `classes` | Multi-clip video/image showcase |
| `locationEnd` | Map clip, street walkthrough, phone numbers, address, and branded end card |
| `customCard` | General-purpose image/video window + pill + card |
| `kineticTitle` | Word-by-word spring pop headline, tags, typewriter subtitle, and floating CTA |
| `statsCounter` | Animated counting metrics (`0` → `2,500+`, `100%`, `96%`) |
| `beforeAfter` | Side-by-side `Before ✕` vs `After ✓` transformation comparison |
| `testimonial` | 5-star review card with quote, avatar, name, and role |
| `splitVideoText` | Half-screen video/image + half-screen animated checklist and CTA |
| `deviceMockup` | iPhone or MacBook frame with gradient headline and circular `ProgressRing` |
| `audioWaveform` | Animated multi-bar `AudioWaveform` visualizer + speaker card |

---

## 5. Using 1,500+ Icons & Tags

- **Icons:** Any `icon` field accepts **any icon name from `lucide-react`** (e.g., `Flame`, `Crown`, `Zap`, `TrendingUp`, `Bot`, `Video`, `Mic`, `ShoppingBag`, `ShieldCheck`, `Star`, `Heart`, `Target`, `Globe`) as well as lowercase aliases (`sparkles`, `mapPin`, `dollar`, `laptop`, `users`, `award`, `rocket`, `check`, `clock`).
- **Tags:** Add any custom tag strings to `tags[]` (e.g., `TRENDING`, `NEW`, `PRO TIP`, `HOT OFFER`, `AI POWERED`, `100% PRACTICAL`, `CERTIFIED`, `ADMISSIONS OPEN`, `VIRAL`, `FAST TRACK`).

---

## 6. Rendering `.mp4` Videos

### Render Default Composition (`SitbaiHumanizedVideo`)
```bash
npm run render
```
Outputs to `output/sitbai-final-1x1.mp4`.

### Render `NewVideoStarter` (or any composition)
```bash
npx remotion render src/index.ts NewVideoStarter output/my-video.mp4
```

### Batch Render (`1:1`, `9:16`, `16:9`)
```bash
npm run render:all
```

---

## 7. Project Structure

```text
remotion-video/
├── assets/                   # Raw source images, logos, and raw video clips
├── audio/                    # Raw voiceover and generated WAV SFX/beats
├── public/                   # Media & audio served by Remotion staticFile()
│   ├── media/                # Normalized muted H.264 clips & images
│   └── audio/                # Active voiceover, bg-beat, whoosh.wav, pop.wav
├── rules/
│   └── learned-rules.md      # Quality & visual hygiene guardrails
├── scripts/
│   ├── generate-audio.js     # Pure-Node PCM WAV beat & SFX synthesizer
│   ├── prepare-human-assets.js # FFmpeg clip trimmer/muter/normalizer
│   └── render-all.js         # Batch multi-format render script
├── src/
│   ├── index.ts              # Remotion registerRoot entrypoint
│   ├── Root.tsx              # Composition registry + Zod schema binding
│   ├── types/
│   │   └── video-schema.ts   # Zod schemas & TypeScript types for all 15 scenes
│   └── humanized/            # Motion components, effects, and scene implementations
└── output/                   # Rendered .mp4 output directory (gitignored)
```
