# How this design system works

Read `DESIGN.md` and the records in `decisions/` before any design work: a screen, a page, a post, a chart or a change to the system.

1. **Use the tokens.** Every color, font, size, space, corner and motion comes from `tokens/` through `dist/tokens.css`. Never hard-code a value the tokens have.
2. **Change the system through a decision.** A new or changed value goes through `design-foundations`: options with examples, their pick, then a record in `decisions/`. Never quietly change a token.
3. **Contrast is the floor.** Run `npm run build` after any token change. A failing pair blocks the change.
4. **Write in their voice.** If they use the AI OS starter, read `voice/core.md` before writing anything as them.

Skill: `design-foundations`. Agent: `design-lead`, for direction, critique and the hard calls.
