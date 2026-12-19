// Builds tokens.css and tokens.json from tokens/*.tokens.json with Style Dictionary, into OUT (default .build/).
// scripts/build.mjs runs this, checks contrast, and copies to dist/ only when every pair passes.
// Usage: node scripts/build-tokens.mjs
import StyleDictionary from 'style-dictionary';
const OUT = process.env.OUT || '.build/';
const sd = new StyleDictionary({
  source: ['tokens/*.tokens.json'],
  log: { verbosity: 'default' },
  platforms: {
    css: { transformGroup: 'css', buildPath: OUT, files: [
      { destination: 'tokens.css', format: 'css/variables', options: { outputReferences: true } } ] },
    json: { transformGroup: 'js', buildPath: OUT, files: [{ destination: 'tokens.json', format: 'json/flat' }] },
  },
});
await sd.buildAllPlatforms();
