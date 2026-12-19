// Run: npm test (after npm install)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, cpSync, readFileSync, writeFileSync, rmSync, symlinkSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const copy = () => { const d = mkdtempSync(join(tmpdir(), 'ds-')); for (const x of ['tokens', 'scripts']) cpSync(join(root, x), join(d, x), { recursive: true }); symlinkSync(join(root, 'node_modules'), join(d, 'node_modules')); return d; };
const run = (d, s, cmd = 'node') => spawnSync(cmd, [s], { cwd: d, encoding: 'utf8' });
const build = (d) => run(d, 'scripts/build.mjs');

test('the starter brand builds, passes contrast and writes the preview', () => {
  const d = copy();
  const r = build(d);
  assert.equal(r.status, 0, r.stdout + r.stderr);
  for (const f of ['tokens.css', 'tokens.json', 'contrast.md', 'preview.html']) assert.ok(existsSync(join(d, 'dist', f)), f);
  rmSync(d, { recursive: true });
});

test('a failing pair stops the build, names the pair, and leaves dist/ as it was', () => {
  const d = copy();
  assert.equal(build(d).status, 0);
  const before = readFileSync(join(d, 'dist/tokens.css'), 'utf8');
  const p = join(d, 'tokens/semantic.tokens.json');
  const s = JSON.parse(readFileSync(p, 'utf8'));
  s.color.text.faint.$value = '{color.neutral.300}';
  writeFileSync(p, JSON.stringify(s));
  const r = build(d);
  assert.equal(r.status, 1);
  assert.match(r.stdout, /FAIL \| ColorTextFaint \| ColorBgPage/);
  assert.equal(readFileSync(join(d, 'dist/tokens.css'), 'utf8'), before);
  rmSync(d, { recursive: true });
});

test('the color range maker writes all six ranges and they still build', () => {
  const d = copy();
  const r = run(d, 'scripts/make-scales.py', 'python3');
  assert.equal(r.status, 0, r.stderr);
  const p = JSON.parse(readFileSync(join(d, 'tokens/primitives.tokens.json'), 'utf8'));
  for (const name of ['neutral', 'primary', 'accent', 'success', 'warning', 'danger']) {
    assert.equal(Object.keys(p.color[name]).filter((k) => k !== 'base').length, 10, name);
  }
  assert.equal(build(d).status, 0);
  rmSync(d, { recursive: true });
});

test('an anchored brand color is kept exactly', () => {
  const d = copy();
  const f = join(d, 'scripts/make-scales.py');
  writeFileSync(f, readFileSync(f, 'utf8').replace('ANCHORS = {}', 'ANCHORS = {"primary": {"700": "#1d4e89"}}'));
  assert.equal(run(d, 'scripts/make-scales.py', 'python3').status, 0);
  const p = JSON.parse(readFileSync(join(d, 'tokens/primitives.tokens.json'), 'utf8'));
  assert.equal(p.color.primary['700'].$value.hex, '#1d4e89');
  assert.equal(build(d).status, 0);
  rmSync(d, { recursive: true });
});

test('the shipped tokens match what the color range maker writes', () => {
  const d = copy();
  run(d, 'scripts/make-scales.py', 'python3');
  for (const f of ['primitives', 'semantic']) {
    assert.equal(readFileSync(join(d, `tokens/${f}.tokens.json`), 'utf8'), readFileSync(join(root, `tokens/${f}.tokens.json`), 'utf8'), f);
  }
  rmSync(d, { recursive: true });
});

test('every decision record has the fields', () => {
  for (const dir of ['decisions', 'examples/worked-example/decisions']) {
    for (const f of readdirSync(join(root, dir)).filter((x) => /^\d{4}-.*\.md$/.test(x))) {
      const t = readFileSync(join(root, dir, f), 'utf8');
      for (const field of ['Date:', 'Decision:']) assert.match(t, new RegExp(field), `${dir}/${f} needs ${field}`);
    }
  }
});
