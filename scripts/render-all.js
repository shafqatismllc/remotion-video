const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const compositionId = process.argv[2] || 'SitbaiHumanizedVideo';
const formats = [
  { ratio: '1:1', suffix: '1x1' },
  { ratio: '9:16', suffix: '9x16' },
  { ratio: '16:9', suffix: '16x9' },
];

fs.mkdirSync('output', { recursive: true });

for (const fmt of formats) {
  const outPath = path.join('output', `${compositionId}-${fmt.suffix}.mp4`);
  const propsJson = JSON.stringify({ config: { aspectRatio: fmt.ratio } });
  const tmpProps = path.join('output', `_tmp-${fmt.suffix}.json`);
  // Note: Remotion --props overrides top-level props; for partial aspectRatio override,
  // edit aspectRatio in Studio or pass full config JSON.
  console.log(`\nRendering ${compositionId} (${fmt.ratio}) -> ${outPath}...`);
  const cmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  execSync(`${cmd} remotion render src/index.ts ${compositionId} "${outPath}"`, {
    stdio: 'inherit',
  });
  if (fs.existsSync(tmpProps)) fs.unlinkSync(tmpProps);
}

console.log('\nBatch render complete!');
