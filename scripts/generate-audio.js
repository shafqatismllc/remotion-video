const fs = require('fs');
const path = require('path');

const SAMPLE_RATE = 44100;

function writeWav(filePath, samples) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const numSamples = samples.length;
  const buffer = Buffer.alloc(44 + numSamples * 2);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + numSamples * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // PCM
  buffer.writeUInt16LE(1, 20);  // format = 1
  buffer.writeUInt16LE(1, 22);  // channels = 1
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(numSamples * 2, 40);

  for (let i = 0; i < numSamples; i++) {
    const clamped = Math.max(-1, Math.min(1, samples[i]));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buffer);
}

// 1. Subtle modern tech background beat (10.0s, 120 BPM = 0.5s per beat)
function generateBgBeat(durationSec = 10.2) {
  const total = Math.floor(SAMPLE_RATE * durationSec);
  const out = new Float32Array(total);
  // Warm minor9 / tech pad frequencies changing every 2.5s
  const chords = [
    [130.81, 196.00, 246.94, 311.13], // Cm9-ish
    [116.54, 174.61, 233.08, 293.66], // Bb6
    [103.83, 155.56, 207.65, 261.63], // Abmaj7
    [123.47, 196.00, 246.94, 293.66], // Gsus/G
  ];

  let noiseState = 12345;
  function rand() {
    noiseState = (noiseState * 1664525 + 1013904223) >>> 0;
    return (noiseState / 4294967296) * 2 - 1;
  }

  for (let i = 0; i < total; i++) {
    const t = i / SAMPLE_RATE;
    const chordIdx = Math.min(chords.length - 1, Math.floor(t / 2.5));
    const chord = chords[chordIdx];

    // Warm pad
    let pad = 0;
    for (let c = 0; c < chord.length; c++) {
      pad += Math.sin(2 * Math.PI * chord[c] * t) * 0.08;
      pad += Math.sin(2 * Math.PI * (chord[c] * 2) * t) * 0.02;
    }

    // Soft kick every 0.5s (120 BPM)
    const beatPos = t % 0.5;
    let kick = 0;
    if (beatPos < 0.18) {
      const kickEnv = Math.exp(-beatPos * 24);
      const kickFreq = 48 + 90 * Math.exp(-beatPos * 35);
      kick = Math.sin(2 * Math.PI * kickFreq * beatPos) * kickEnv * 0.28;
    }

    // Subtle off-beat closed hat every 0.25s
    const eighthPos = (t + 0.25) % 0.5;
    let hat = 0;
    if (eighthPos < 0.045) {
      const hatEnv = Math.exp(-eighthPos * 95);
      hat = rand() * hatEnv * 0.055;
    }

    // Gentle pluck arpeggio every 0.25s
    const arpIdx = Math.floor(t / 0.25) % chord.length;
    const arpPos = t % 0.25;
    const arpFreq = chord[arpIdx] * 2;
    const arpEnv = Math.exp(-arpPos * 14);
    const arp = Math.sin(2 * Math.PI * arpFreq * arpPos) * arpEnv * 0.06;

    // Master fade-in / fade-out
    let env = 1;
    if (t < 0.35) env = t / 0.35;
    if (t > durationSec - 0.8) env = Math.max(0, (durationSec - t) / 0.8);

    out[i] = (pad + kick + hat + arp) * env * 0.75;
  }
  return out;
}

// 2. Smooth whoosh transition SFX (0.35s)
function generateWhoosh(durationSec = 0.35) {
  const total = Math.floor(SAMPLE_RATE * durationSec);
  const out = new Float32Array(total);
  let lp = 0;
  let noiseState = 98765;
  function rand() {
    noiseState = (noiseState * 1664525 + 1013904223) >>> 0;
    return (noiseState / 4294967296) * 2 - 1;
  }
  for (let i = 0; i < total; i++) {
    const p = i / total;
    const env = Math.sin(Math.PI * p); // smooth bell
    const cutoff = 0.03 + 0.22 * Math.sin(Math.PI * p);
    lp = lp + cutoff * (rand() - lp);
    out[i] = lp * env * 0.55;
  }
  return out;
}

// 3. Crisp UI pop SFX (0.14s)
function generatePop(durationSec = 0.14) {
  const total = Math.floor(SAMPLE_RATE * durationSec);
  const out = new Float32Array(total);
  for (let i = 0; i < total; i++) {
    const t = i / SAMPLE_RATE;
    const env = Math.exp(-t * 36);
    const freq = 520 + 480 * Math.exp(-t * 45);
    out[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.45;
  }
  return out;
}

const bg = generateBgBeat(10.2);
const bgUrdu = generateBgBeat(39.0);
const bgHuman = generateBgBeat(82.5);
const whoosh = generateWhoosh(0.35);
const pop = generatePop(0.14);

for (const dir of ['audio', 'public/audio']) {
  writeWav(path.join(dir, 'bg-beat.wav'), bg);
  writeWav(path.join(dir, 'bg-beat-urdu.wav'), bgUrdu);
  writeWav(path.join(dir, 'bg-beat-human.wav'), bgHuman);
  writeWav(path.join(dir, 'whoosh.wav'), whoosh);
  writeWav(path.join(dir, 'pop.wav'), pop);
}

// Copy logo into public/ for Remotion staticFile
fs.mkdirSync('public', { recursive: true });
fs.copyFileSync('assets/SITBAI.jpg', 'public/SITBAI.jpg');
console.log('Generated audio files and copied SITBAI.jpg to public/.');
