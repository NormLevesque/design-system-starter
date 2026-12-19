// Writes dist/preview.html: every color range, the type scale, and a few pieces built only from the tokens.
// Open it in a browser after `npm run build` to see the system. Usage: node scripts/preview.mjs
import { readFileSync, writeFileSync } from 'node:fs';
const css = readFileSync('dist/tokens.css', 'utf8');
const t = JSON.parse(readFileSync('dist/tokens.json', 'utf8'));
const ranges = ['neutral', 'primary', 'accent', 'success', 'warning', 'danger'];
const steps = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const swatch = (r) => `<div class="range"><h3>${r}</h3><div class="row">${steps.map((s) => {
  const hex = t[`Color${cap(r)}${s}`];
  const dark = parseInt(s, 10) >= 600;
  return `<div class="sw" style="background:${hex};color:${dark ? '#fff' : '#111'}"><b>${s}</b><span>${hex}</span></div>`;
}).join('')}</div></div>`;
// Type sizes come from the tokens, largest first, so a new scale shows up here.
const sizesAll = Object.keys(t).map((k) => k.match(/^FontSize(\d+)$/)).filter(Boolean).map((m) => Number(m[1])).sort((a, b) => b - a);
const sizes = sizesAll;
const small = sizes[sizes.length - 1] || 13;   // the smallest size, for labels
const mid = sizes[sizes.length - 3] || 20;      // a step above body, for card titles
// Load the first font of each family from Google Fonts, read from the tokens, so a font change shows up here too.
const first = (v) => String(v).split(',')[0].replace(/["']/g, '').trim();
// One link per family: a font Google Fonts doesn't host then falls back on its own, without taking the other down.
const fonts = [...new Set([first(t.FontFamilyDisplay), first(t.FontFamilyText)])]
  .map((f) => `<link href="https://fonts.googleapis.com/css2?family=${f.replace(/ /g, '+')}:wght@400;600&display=swap" rel="stylesheet">`).join('\n');
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Design system preview</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
${fonts}
<style>${css}
body{margin:0;background:var(--color-bg-page);color:var(--color-text-default);font-family:var(--text-style-font-text);font-size:var(--font-size-16);line-height:var(--text-style-line-height-body)}
main{max-width:1040px;margin:0 auto;padding:var(--spacing-page-inset)}
h1,h2{font-family:var(--text-style-font-display);font-weight:var(--font-weight-semibold);line-height:var(--text-style-line-height-h1)}
h1{font-size:${sizes[2] || 49}px;line-height:1.1;margin:0 0 var(--space-8)} h2{font-size:${sizes[4] || 31}px;line-height:1.2;margin:var(--space-64) 0 var(--space-16)}
h3{font-size:${small}px;text-transform:uppercase;letter-spacing:.06em;color:var(--color-text-subtle);margin:var(--space-16) 0 var(--space-8)}
.lede{color:var(--color-text-subtle);max-width:60ch}
.row{display:grid;grid-template-columns:repeat(10,1fr);border-radius:var(--shape-radius);overflow:hidden}
.sw{padding:var(--space-12) var(--space-8);font-size:${small}px;display:flex;flex-direction:column;gap:2px;min-height:64px}
.sw span{opacity:.85;font-variant-numeric:tabular-nums}
.type div{display:flex;gap:var(--space-16);align-items:baseline;border-bottom:1px solid var(--color-border-subtle);padding:var(--space-8) 0}
.type small{width:40px;color:var(--color-text-faint);font-size:${small}px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:var(--spacing-app-gap)}
.card{background:var(--color-bg-card);border-radius:var(--shape-radius);box-shadow:var(--elevation-raised);padding:var(--spacing-app-inset)}
.card h4{font-size:${mid}px;margin:0 0 var(--space-8)}
.btn{font:inherit;font-weight:var(--font-weight-semibold);border-radius:var(--shape-radius);padding:var(--space-12) var(--space-16);border:1px solid transparent;cursor:pointer;transition:background var(--motion-settle-duration) var(--motion-settle-easing)}
.btn.primary{background:var(--color-action-primary);color:var(--color-action-on-primary)} .btn.primary:hover{background:var(--color-action-primary-hover)}
.btn.secondary{background:transparent;color:var(--color-text-default);border-color:var(--color-border-control)}
.btn:focus-visible{outline:3px solid var(--color-action-focus);outline-offset:2px}
.field{display:block;width:100%;box-sizing:border-box;margin:var(--space-8) 0 var(--space-16);padding:var(--space-12);font:inherit;background:var(--color-bg-field);color:var(--color-text-default);border:1px solid var(--color-border-control);border-radius:var(--shape-radius)}
.note{border-radius:var(--shape-radius);padding:var(--space-12) var(--space-16);margin-bottom:var(--space-8)}
.ok{background:var(--color-status-success-bg);color:var(--color-status-success-text)} .warn{background:var(--color-status-warning-bg);color:var(--color-status-warning-text)} .bad{background:var(--color-status-danger-bg);color:var(--color-status-danger-text)}
a{color:var(--color-text-link)} .accent{color:var(--color-text-accent);font-weight:var(--font-weight-semibold)}
.bars{display:flex;align-items:flex-end;gap:var(--space-8);height:120px}
.bars div{flex:1;border-radius:var(--shape-radius) var(--shape-radius) 0 0}
@media (prefers-reduced-motion:reduce){*{transition:none!important}}
</style></head><body><main>
<h1>Design system preview</h1>
<p class="lede">Built only from the tokens in <code>tokens/</code>. Change a token, run <code>npm run build</code>, and reload. Every promised text and background pair passed the contrast check, listed in <code>dist/contrast.md</code>.</p>
<h2>Color</h2>${ranges.map(swatch).join('')}
<h2>Type</h2><div class="type">${sizes.map((s) => `<div><small>${s}</small><span style="font-size:${s}px;font-family:var(${s >= 25 ? '--text-style-font-display' : '--text-style-font-text'});line-height:1.15">The quick brown fox</span></div>`).join('')}</div>
<h2>Pieces</h2><div class="grid">
<div class="card"><h4>A card</h4><p>Body text on a card, with a <a href="#">link</a> and an <span class="accent">accent</span>.</p><button class="btn primary">Save</button> <button class="btn secondary">Cancel</button></div>
<div class="card"><h4>A form</h4><label>Your name<input class="field" placeholder="Type here"></label><button class="btn primary">Continue</button></div>
<div class="card"><h4>Status</h4><div class="note ok">Saved. Everything ran.</div><div class="note warn">Check this before Friday.</div><div class="note bad">That didn't save. Try again.</div></div>
<div class="card"><h4>A chart</h4><div class="bars"><div style="height:60%;background:var(--color-data-series-1)"></div><div style="height:85%;background:var(--color-data-series-1)"></div><div style="height:45%;background:var(--color-data-series-2)"></div><div style="height:70%;background:var(--color-data-series-3)"></div><div style="height:35%;background:var(--color-data-comparison)"></div></div></div>
</div></main></body></html>`;
writeFileSync('dist/preview.html', html);
console.log('wrote dist/preview.html');
