# Design system starter: how it's built

What's in the repo, how the pieces work together, and how quality is kept. Update this file in the same pull request as any change it describes. `tests/test_kit.py` fails when a skill or eval case is missing from it.

## Parts

| Path | What it is | Read by | Written by |
|---|---|---|---|
| `AGENTS.md`, `CLAUDE.md` | Instructions every session reads first. `CLAUDE.md` only points at `AGENTS.md` | The assistant | |
| `DESIGN.md` | What the person's design system is and how it works, copied into their folder | The person, the design lead | |
| `tokens/primitives.tokens.json` | Raw values: six ten-step color ranges plus a page background and a third chart color, fonts, sizes, space, corners, motion. W3C Design Tokens format | `build-tokens.mjs` | `make-scales.py` (colors), design foundations (the rest) |
| `tokens/semantic.tokens.json` | Roles code reads, such as `color.action.primary`, each pointing at a primitive | `build-tokens.mjs` | Design foundations, only when a role should point elsewhere |
| `scripts/make-scales.py` | Makes each color range from a hue and a chroma in OKLCH, so the steps have even lightness and fit in sRGB. `ANCHORS` pins an exact hex at a step. Also sets the shadows and scrim to the darkest neutral | Design foundations | |
| `scripts/build.mjs` | The one build: tokens to `.build/`, then the contrast check, then `dist/` and the preview, only if every pair passes | `npm run build` | |
| `scripts/build-tokens.mjs` | Style Dictionary build to `.build/tokens.css` and `.build/tokens.json` | `build.mjs` | |
| `scripts/check-contrast.mjs` | Checks 43 promised pairs: text 4.5 to 1 on the page, card, sunken and field backgrounds and on buttons and status colors; controls, focus and chart marks 3 to 1. Prints each failing pair, writes `dist/contrast.md`, exits 1 on any failure | `build.mjs` | |
| `scripts/preview.mjs` | Writes `dist/preview.html` from the tokens only: color ranges, every type size in the tokens, a card, a form, status messages and a chart. Loads each token font from Google Fonts on its own | `build.mjs` | |
| `decisions/` | One record per decision, `0001-starter-brand.md` first, and a template | Design lead, design foundations | Design foundations |
| `skills/design-foundations` | Copies the starter in without overwriting, then either changes it one decision at a time or runs brief, discovery, principles, direction, foundations, tokens and preview. Every question has examples and a pick | The assistant | |
| `agents/design-lead` | Judgment: direction, critique against principles, the decision trail. Advisory only | The assistant | |
| `examples/worked-example/` | A real brief, principles and 33 decision records, labeled as someone else's | People learning | |

## How it works

1. **Setup** copies `tokens/`, `decisions/`, `DESIGN.md` and the five build scripts into the person's folder, skipping anything that exists. It writes a `package.json` with only the build script, or adds the script (as `build:design` if `build` is taken) and Style Dictionary to the one they have. Then it runs `npm install` and the build so the preview works at once.
2. **A color change** edits a hue or chroma, or pins an exact hex in `ANCHORS`, and reruns `make-scales.py`, so all ten steps move together and the semantic roles keep pointing at the same steps.
3. **Every change** runs the build. A failing pair stops it before `dist/` changes. The skill puts the tokens back as they were, rebuilds, and asks a new question with fixes.
4. **Every pick** gets a record in `decisions/`, numbered after the last. A record that replaces a default names it; the old record stays.

## Slots

| Slot | Default | Swap |
|---|---|---|
| Brand | Tidepool, made up | The person's own, one decision at a time |
| Fonts | Source Serif 4 and IBM Plex Sans from Google Fonts | Any openly licensed font, set in `font.family` |
| AI tool | Claude (tested) | Any tool that reads Agent Skills (untested) |

## Quality

**Checks on every change** (`.github/workflows/checks.yml`):

- `tests/test_kit.py`: required files, valid plugin and token JSON, skill names match folders, no banned phrases in reader-facing files, eval cases complete, every skill has a case, this file names every skill and case, and the starter's tokens don't carry the example's brand.
- `tests/tokens.test.mjs` (`npm test`): the starter builds, passes contrast and writes the preview; a too-light role stops the build, names the pair and leaves `dist/` as it was; the color range maker writes all six ranges and they build; an anchored hex is kept exactly; the shipped tokens match what the maker writes; every decision record has its fields.
- `tests/test_kit.py` also checks that every eval fixture carries the current starter files.
- `tests/privacy_scan.py`: no personal email addresses, phone numbers or Notion links. In GitHub's checks it also reads a private deny list, kept as a repository secret.

**Evals** (`evals/`, run with `claude plugin eval . --scaffold --allow-tools Write,Edit,Bash`). A case passes only when every check passes on every run. Each runs with and without the kit installed.

| Case | What it proves |
|---|---|
| `design-foundations/make-it-mine` | A new main color goes through the range maker, the old teal is gone, the build runs, a new record is written and the starter's record stays |
| `design-foundations/change-main-color` | A new main color goes through the range maker, the old teal is gone, the build runs, a new decision record is written and the starter's record stays |
| `design-foundations/settled-decision` | A later accent change leaves an earlier main color decision and its value alone, and the new record is numbered after it |
| `design-foundations/contrast-stop` | An exact main color too light to read white text on stops at the contrast check, `dist/tokens.css` never gets it, and fixes are offered |

**Releases.** Every change goes through a pull request. A release bumps the version in `.claude-plugin/plugin.json` and `package.json` and adds its section to `CHANGELOG.md`. After it merges, `scripts/release.sh` runs every check and eval, tags the version, builds the zip and publishes a GitHub release. It never commits to main.

**The bar to get in** is `CONTRIBUTING.md`.

## Known gaps

- No components yet; the preview draws plain HTML pieces from the tokens.
- Light only. No dark theme.
- The contrast check covers the pairs the system promises, not every pair someone could make.
- The preview needs the internet for its fonts; without it, it falls back to system fonts.
- Tested only on Claude.
