# Your design system

One set of design decisions for everything you build: colors, type, spacing, corners and motion, saved as design tokens that code and design tools can both read.

- **`tokens/`** holds the values. `primitives.tokens.json` has the raw values (color ranges, fonts, sizes, space). `semantic.tokens.json` gives them jobs, like `color.action.primary` or `color.text.subtle`, and is what your code reads. The format is the W3C Design Tokens standard.
- **`decisions/`** holds one record per decision: what was asked, the options, the pick and why.
- **`npm run build`** turns the tokens into CSS variables, checks every promised text and background pair for contrast (`dist/contrast.md`), and only then updates `dist/tokens.css` and writes `dist/preview.html`. A failing pair stops the build and `dist/` keeps the last version that passed.
- **`scripts/make-scales.py`** makes each color's ten steps from a hue and a strength, so changing a color means changing one line. To keep an exact brand color, pin it in `ANCHORS`.

To use it in an app or page, link `dist/tokens.css` and use the variables, such as `var(--color-action-primary)`.

It starts as Tidepool, a made-up brand (`decisions/0001-starter-brand.md`). Say "make this design system mine" to change it, one decision at a time.
