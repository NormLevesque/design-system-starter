---
name: design-foundations
description: Build your own design system the way a design team would, one decision at a time with examples, saved as design tokens with a contrast check and a decision record for every choice. Use when someone says "make this design system mine," "change the main color," "set up my design system," "start from a brief," or wants to choose a visual direction, a font, colors, spacing or motion.
license: MIT
metadata:
  version: "0.1.0"
---

# Design foundations

`<kit>` below means the kit's own folder: `${CLAUDE_PLUGIN_ROOT}` when that's set, otherwise the folder two levels above this SKILL.md. Work in the folder that holds their `tokens/` and `decisions/`. Every file you change, run or write is in that working folder, by its relative path (`scripts/make-scales.py`, `tokens/...`, `decisions/...`). `<kit>` is read-only: copy from it, never edit or run scripts there. If a write is refused, check that you're in the working folder before anything else.

Turns open design choices into decisions a person can make well, one at a time, with examples, and saves each one where code and design tools can both read it. The `design-lead` agent brings the judgment; this skill is the procedure.

## Start

1. If the working folder has no `tokens/`, set it up with your file tools, skipping any file that already exists:
   - Copy `tokens/`, `decisions/` and `DESIGN.md` from `<kit>`.
   - Copy these five from `<kit>/scripts/` into `scripts/`: `build.mjs`, `build-tokens.mjs`, `check-contrast.mjs`, `preview.mjs`, `make-scales.py`. Nothing else from that folder.
   - No `package.json` yet: write one with `"scripts": {"build": "node scripts/build.mjs"}` and `"devDependencies": {"style-dictionary": "^5"}`. One already there (an app folder): add that `devDependencies` line, and the build script as `build` if the name is free, otherwise as `build:design`, and say which. Change nothing else in their file.
   - Add `.build/` and `node_modules/` to `.gitignore` if they aren't there.
   Then run `npm install` and the build once, so they can open `dist/preview.html` and see the starter brand.
2. Read `DESIGN.md`, every file in `decisions/`, and `design-brief.md` and `principles.md` if they exist. Never redo a settled decision unless they ask.
3. Ask one question, with the starter brand's preview as the sample: **(a) make the starter brand theirs,** changing only what they want, or **(b) run the full process** from a brief, the way a design team would. Use the question shape below, and end it with your pick on one line: `My pick: (a), because ...` when they want something working today, (b) when the design system is the work itself. That choice is the only question in the message, and the pick line is its last line: nothing after it, and don't ask what to change yet. If they've already said which path and what to change, skip this question.

## Path (a): make the starter brand theirs

1. Ask what they'd change first, with the usual list as options: the main color, the accent, the fonts, the corners, how much space things get, motion. They can name more than one.
2. Take each change as one question in the shape below, with samples built from real values. For a color, show three or four candidates as swatches on the page background with a button in each. For fonts, a heading, a paragraph and a button in each candidate.
3. Before changing anything, keep a copy of `tokens/` and `scripts/make-scales.py` so you can put them back.
4. Apply the pick:
   - A color range: change its hue or chroma in `scripts/make-scales.py` and run `python3 scripts/make-scales.py`, so all ten steps (50 to 900) move together.
   - An exact brand color: add it to `ANCHORS` in `scripts/make-scales.py` at the step the role uses (buttons and links use primary 700; `tokens/semantic.tokens.json` says which step each role uses), then run the script. That step keeps the hex exactly and the rest of the range takes its hue.
   - A font, space step or motion: change the value in `tokens/primitives.tokens.json`.
   - Corners: add a new step to `radius` in `tokens/primitives.tokens.json` named for its value (`radius.12`) and point `shape.radius` in `tokens/semantic.tokens.json` at it, so a token's name never lies about its value.
   - Change `tokens/semantic.tokens.json` otherwise only when a role should point at a different step.
5. Run the build (`npm run build`, or `npm run build:design` if that's the name you used). It prints each failing pair and stops before `dist/` changes, so apps keep the last version that passed. On a failure, put back the copy from step 3, run the build again, then (unless they left the value to you; see below) show which pairs failed and offer two fixes as a new question (a darker step for text, dark text on the light color, or keeping the color as an accent). Never leave a failing change in place.
6. Write a decision record for each pick as a new file with the Write tool, never through the shell (no `cp`, no `cat >`), then show the new preview and say the build passed the contrast check. This holds when they answered up front too.

**When they leave the value to you** ("use your pick," no options): choose it yourself, apply it, build, and write its record before you reply, without asking. The change isn't done until its record exists. If your first choice fails contrast, put back the copy, choose the closest value that passes, apply that instead, and say what you changed and why.

**When they name an exact value** (a hex code, a font), even with "just do it": that value is theirs, so never swap in a different one. If it fails contrast, put everything back as step 5 says, tell them it wasn't applied, which pairs failed (buttons, button text, links), and offer the fixes as a question.

## Path (b): the full process

Each stage ends with its artifact and a decision record for each choice. Their own design system's decisions in `<kit>/examples/worked-example/` show what each stage produced for one real person.

1. **Brief** (`design-brief.md`): the problem, who uses what they build, the products, goals, how they'll know it worked, and what's out of scope.
2. **Discovery** (`research/`): what works and what breaks in anything they've already built, and three to five sites or apps they like and two they don't, with what they're reacting to.
3. **Principles** (`principles.md`): three to five, each one sentence plus what it rules out. Ask "what should it feel like" first, with example words.
4. **Direction:** two or three small previews (palette, a type pairing, a card, a button, a list row), built from the principles. Critique them with the design-lead agent. They pick one.
5. **Foundations,** in this order, each one question with samples: color (a neutral range, one main color, one accent, status colors), type (one or two families and a scale), spacing, corners, depth (shadows or none), motion, then icons, illustration, photos and charts as one set so they match. A new type scale means new `font.size` steps in the primitives, and `text-style.size` and `text-style.line-height` in the semantic file pointed at them, or the build can't find the old sizes.
6. **Tokens:** save every pick in `tokens/` (colors through `scripts/make-scales.py`) and run the build until every pair passes.
7. **Preview:** they review `dist/preview.html` before anyone builds components on it.

## Asking a design question

```
<the question, the way you would ask a friend>
What this decides: <one sentence on what it changes in what they build>
(a) <option>: <one line>. [sample]
(b) <option>: <one line>. [sample]
(c) <option>: <one line>. [sample]
My pick: (<letter>), because <one or two sentences tied to a principle or what they said they want>.
```

- Two to four options. One question per message.
- A visual choice always gets a visual sample. Draw it in the chat where you can; otherwise give hex values or font names and build a small preview page.
- Explain a design word in one sentence the first time it comes up.
- No answer keeps your pick, written as `default (unanswered)` in its record.

## Decision records

`decisions/NNNN-<slug>.md`, numbered after the last one there:

```
# NNNN <the decision, in a short sentence>
Date: <date>. Decided by: <their name, or default (unanswered)>.
Context: <why this came up>
Options: <each option as shown>
Decision: <the pick, with its values>
Principle served: <name, or what they said they want>
Rules out: <what this means they won't do>
```

When a pick replaces a starter default, the new record says which one it replaces. The old record stays.

## Never

- Put a value in the tokens that they didn't pick. Samples are fine; only the pick goes in.
- Ask a design question without examples.
- Use a font, icon or image without an open license.
- Ship a failing contrast pair.
- Mark your own work as reviewed. Have someone, or a separate review, check it in a browser.
