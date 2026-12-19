# Design system starter

Make your own design system with an AI design lead. It asks you one question at a time, shows you real examples for every choice, recommends a pick, and writes down what you decided and why. You end up with colors, type, spacing and motion that every app, page and post you build can share.

## Why

Everything you build with AI ends up looking a little different. Each new app picks its own colors and fonts, a page made last month doesn't match the one made today, and whether text is readable comes down to luck. Most of us aren't designers, so the choices that would fix it feel abstract and easy to put off.

## What you get

- **A design lead.** It runs the process a design team would and explains each design term the first time it comes up. Every question comes with examples, so you're picking between things you can see.
- **Two ways in.** Start from Tidepool, a made-up brand that works the moment you install it, and change only what you want: the main color, the fonts, the corners. Or start from a brief and build your own from the ground up.
- **Tokens your code can use.** Every value is saved in the W3C Design Tokens format and built into CSS variables, so an app, a page or a slide can all read the same colors and sizes.
- **Readable by everyone.** Every build checks that text stands out from its background well enough for people with low vision, and won't finish if something doesn't.
- **A preview page** that shows your whole system after every change.
- **A record of every decision,** so you, or anyone helping you, can see why things are the way they are.
- **A real example.** The brief, principles and 33 decisions from one person's design system, made with this method.

## Start

1. **Install it.**
   - Claude Code: `/plugin marketplace add NormLevesque/design-system-starter`, then `/plugin install design-system-starter@design-system-starter`.
   - Claude app: download `design-system-starter.zip` from the latest release on GitHub and upload it under Customize, then Browse plugins.
   - Anything else (ChatGPT, Codex, Cursor): download the kit into the folder you work in as `design-system-starter/`, and point your tool at its `skills/` folder and `AGENTS.md`.
2. **Have Node.js and Python 3 ready.** Node builds the tokens and Python makes the color ranges.
3. **Open the folder you want your design system in and say "make this design system mine."** It copies the starter in, builds it once and shows you the preview.

## What's where

| Path | What it holds |
|---|---|
| `tokens/` | Every value: raw values in `primitives.tokens.json`, and the job each one does in `semantic.tokens.json`. |
| `decisions/` | One record per decision, starting with the starter brand. |
| `scripts/` | The token build, the contrast check, the preview page and the color range maker. |
| `skills/`, `agents/` | Design foundations, and the design lead. |
| `examples/worked-example/` | A real design system's brief, principles and decisions. |

## Better with the AI OS starter

The kit works on its own. With the [AI OS starter](https://github.com/NormLevesque/ai-os-starter) in the same folder, the design lead knows who you are and writes in your voice.

## Works with

Skills use the open [Agent Skills](https://agentskills.io) format, so they run in Claude, ChatGPT, Codex, Cursor and other tools. Everything here is tested on Claude.

## Credit and license

Code is MIT. Writing is CC BY 4.0. Fonts and tools are listed in `NOTICE.md`.

Want to add something? See `CONTRIBUTING.md`. If something here helps you, or you find a better way, open an issue.
