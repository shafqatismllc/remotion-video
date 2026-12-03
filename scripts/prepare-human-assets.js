const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const mediaDir = path.join(__dirname, '..', 'public', 'media');
const audioDir = path.join(__dirname, '..', 'public', 'audio');
fs.mkdirSync(mediaDir, { recursive: true });
fs.mkdirSync(audioDir, { recursive: true });

// 1. Copy human voiceover
fs.copyFileSync(
  path.join(__dirname, '..', 'audio', 'Urdu Voice Over.mp3'),
  path.join(audioDir, 'urdu-real-vo.mp3')
);

// 2. Copy images with clean web-safe filenames
const imageCopies = [
  ['assets/images/Ai Automation.png', 'ai-automation.png'],
  ['assets/images/Digital Marketing Image.jpg', 'digital-marketing.jpg'],
  ['assets/images/DropShipping.png', 'dropshipping.png'],
  ['assets/images/ebay.jpg', 'ebay.jpg'],
  ['assets/images/TikTok Shop.webp', 'tiktok-shop.webp'],
  ['assets/videos clips/Certificate/During Certificate cermany.png', 'certificate-ceremony.png'],
];

for (const [src, dest] of imageCopies) {
  fs.copyFileSync(path.join(__dirname, '..', src), path.join(mediaDir, dest));
}

// 3. Mute (-an) and normalize video clips to H.264 30fps for fast, reliable Remotion rendering
const videoClips = [
  {
    src: 'assets/videos clips/During class/WhatsApp Video 2026-12-02 at 11.36.40 AM.mp4',
    dest: 'class-female.mp4',
    start: 0,
    duration: 8,
  },
  {
    src: 'assets/videos clips/During class/WhatsApp Video 2026-12-02 at 11.36.41 AM.mp4',
    dest: 'class-male-1.mp4',
    start: 0,
    duration: 8,
  },
  {
    src: 'assets/videos clips/During class/WhatsApp Video 2026-12-02 at 11.36.45 AM.mp4',
    dest: 'class-male-2.mp4',
    start: 0,
    duration: 8,
  },
  {
    src: 'assets/videos clips/During class/WhatsApp Video 2026-12-02 at 11.36.45 AM (1).mp4',
    dest: 'class-campus.mp4',
    start: 1,
    duration: 8,
  },
  {
    src: 'assets/videos clips/Map Space to sitbai.mp4',
    dest: 'map-sitbai.mp4',
    start: 1.5,
    duration: 8,
  },
  {
    src: 'assets/videos clips/address.mp4',
    dest: 'address-walk.mp4',
    start: 2.0,
    duration: 12,
  },
];

for (const clip of videoClips) {
  const srcPath = path.join(__dirname, '..', clip.src);
  const destPath = path.join(mediaDir, clip.dest);
  console.log(`Processing muted clip: ${clip.dest}`);
  execSync(
    `ffmpeg -y -loglevel error -ss ${clip.start} -t ${clip.duration} -i "${srcPath}" -an -r 30 -c:v libx264 -preset fast -crf 22 -pix_fmt yuv420p "${destPath}"`
  );
}

console.log('All media assets prepared and muted.');
