const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const compositionId = process.argv[2] || 'SitbaiHumanizedVideo';
const onlyRatiosArg = process.argv[3]; // optional comma-separated e.g. "1:1,9:16,16:9"
const allFormats = [
  { ratio: '1:1', suffix: '1x1' },
  { ratio: '9:16', suffix: '9x16' },
  { ratio: '16:9', suffix: '16x9' },
];

const formats = onlyRatiosArg
  ? allFormats.filter((f) => onlyRatiosArg.split(',').includes(f.ratio))
  : allFormats;

if (formats.length === 0) {
  console.error(`No matching aspect ratios for "${onlyRatiosArg}". Expected 1:1, 9:16, or 16:9.`);
  process.exit(1);
}

fs.mkdirSync('output', { recursive: true });
const cmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const results = [];

for (const fmt of formats) {
  const outPath = path.join('output', `${compositionId}-${fmt.suffix}.mp4`);
  const tmpProps = path.join('output', `_tmp-${compositionId}-${fmt.suffix}.json`);

  fs.writeFileSync(tmpProps, JSON.stringify({ aspectRatio: fmt.ratio }, null, 2));
  console.log(`\nRendering ${compositionId} (${fmt.ratio}) -> ${outPath}...`);

  try {
    execSync(
      `${cmd} remotion render src/index.ts ${compositionId} "${outPath}" --props="${tmpProps}"`,
      { stdio: 'inherit' }
    );
    const sizeMB = (fs.statSync(outPath).size / (1024 * 1024)).toFixed(2);
    results.push({ ratio: fmt.ratio, outPath, sizeMB });
  } finally {
    if (fs.existsSync(tmpProps)) {
      fs.unlinkSync(tmpProps);
    }
  }
}

console.log('\nBatch render complete:');
for (const r of results) {
  console.log(`  - ${r.ratio}: ${r.outPath} (${r.sizeMB} MB)`);
}
