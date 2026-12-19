// The one build: tokens to CSS, then the contrast check, then dist/ and the preview, in that order.
// Nothing reaches dist/tokens.css unless every promised pair passes, so an app never picks up a failing color.
// Usage: npm run build (or node scripts/build.mjs)
import { spawnSync } from 'node:child_process';
import { copyFileSync, mkdirSync } from 'node:fs';
const env = { ...process.env, OUT: '.build/' };
const step = (s) => spawnSync('node', [s], { stdio: 'inherit', env }).status;
if (step('scripts/build-tokens.mjs') !== 0) process.exit(1);
if (step('scripts/check-contrast.mjs') !== 0) {
  console.log('Not built: dist/ still holds the last version that passed. Each failing pair is listed above and in dist/contrast.md.');
  process.exit(1);
}
mkdirSync('dist', { recursive: true });
for (const f of ['tokens.css', 'tokens.json']) copyFileSync(`.build/${f}`, `dist/${f}`);
process.exit(step('scripts/preview.mjs'));
