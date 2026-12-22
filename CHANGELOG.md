# Changelog

## 0.1.0 (2026-12-19)

- Fixed, from the first full gate run: the opening question ends with "My pick: ..., because" and asks nothing else; when they leave the value to you, the change is applied and recorded without a question, moving to the closest passing value if the first fails contrast, while an exact value they named is never swapped: it's put back and they choose a fix; every pick gets its decision record as a new file, and the reply says the contrast check passed; every change happens in the working folder, never in the kit's own installed copy.
- Releases run one gate, `scripts/gate.py` (settings in `gate.json`): tests and the privacy check, then every eval case three times with the agent under test on Sonnet and Sonnet judges. Fixtures run in a temporary folder first, so a broken fixture fails before anything is spent. A usage limit or sign-in problem stops the release as `RELEASE INFRA` instead of failing it, and a case that passed on the same files isn't run again. `--dry` shows what would run; `--publish-only` no longer reruns the evals. Pull requests run the same gate without the evals. The gate won't run below three runs or with Haiku, fails when an existing eval check changes without a changelog line about it, and fails when a new skill has no eval case.
- Evals: every check that judged several things at once is now one check per thing, and anything a pattern can check (a number, a word, a length, a name that must not appear) is a regex check. Judges run on Sonnet instead of the tool's default, Haiku, which passed and failed the same work in the same run. The checks were wrong to be bundled, not the skills; no requirement was dropped.
- Design foundations: make the starter brand yours one decision at a time, or run the full process from a brief, with examples and a recommended pick for every question.
- A design lead agent for direction, critique and the hard calls.
- Tidepool, a made-up starter brand that builds and passes contrast out of the box.
- Tokens in the W3C format, built to CSS variables, a contrast check on every promised pair, and a preview page.
- A worked example: a real design system's brief, principles and 33 decision records to learn from, made anonymous so it passes the privacy check (`examples/worked-example/`).
- Checks for shape, voice, privacy and tokens, and eval cases for the skill, including changing the main color end to end.
