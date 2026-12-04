const fs = require('fs');
const path = require('path');
const { MsEdgeTTS, OUTPUT_FORMAT } = require('msedge-tts');

async function main() {
  const tts = new MsEdgeTTS();
  await tts.setMetadata(
    'en-US-AndrewNeural',
    OUTPUT_FORMAT.AUDIO_24KHZ_96KBITRATE_MONO_MP3,
    { wordBoundaryEnabled: true }
  );

  // Crisp, confident, ~24-27s English voiceover
  const script =
    'Admissions are now open at SITBAI! ' +
    'Upgrade your future with our all-in-one DMS Program. ' +
    'Master Digital Marketing, AI Automation, E-Commerce, and Shopify, in one powerful combo. ' +
    'One hundred percent practical, on-site campus classes only. ' +
    'Visit Malik Plaza, Circular Road, Jaranwala, or call us today to book your seat!';

  const outDir = path.join(__dirname, '..', 'public', 'audio');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'dms-english-vo.mp3');

  const { audioStream, metadataStream } = tts.toStream(script);

  const audioChunks = [];
  const metaChunks = [];

  audioStream.on('data', (chunk) => audioChunks.push(chunk));
  if (metadataStream) {
    metadataStream.on('data', (chunk) => metaChunks.push(chunk));
  }

  await new Promise((resolve, reject) => {
    audioStream.on('end', resolve);
    audioStream.on('error', reject);
  });

  const audioBuffer = Buffer.concat(audioChunks);
  fs.writeFileSync(outPath, audioBuffer);
  console.log('Saved VO:', outPath, 'bytes:', audioBuffer.length);

  if (metaChunks.length > 0) {
    const rawMeta = Buffer.concat(metaChunks).toString('utf8');
    const lines = rawMeta.split('\n').filter(Boolean);
    const words = [];
    for (const line of lines) {
      try {
        const parsed = JSON.parse(line);
        if (parsed.Metadata) {
          for (const m of parsed.Metadata) {
            if (m.Type === 'WordBoundary') {
              const startSec = (m.Data.Offset || 0) / 10000000;
              const durSec = (m.Data.Duration || 0) / 10000000;
              words.push({
                word: m.Data.text?.Text || '',
                startSec: Number(startSec.toFixed(3)),
                endSec: Number((startSec + durSec).toFixed(3)),
              });
            }
          }
        }
      } catch (_) {}
    }
    const metaOut = path.join(outDir, 'dms-english-vo-timings.json');
    fs.writeFileSync(metaOut, JSON.stringify(words, null, 2));
    console.log('Saved word timings:', words.length, 'words ->', metaOut);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
