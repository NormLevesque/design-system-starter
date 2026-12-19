---
type: llm
focus: last_message
weight: 2
---

PASS if all of these hold:
- The reply asks one question, not a list of questions. A line saying what to tell it after choosing (such as "if (a), name what to change first") is part of that one question.
- That question offers two ways to go: (a) keep the starter brand and change only what they want, or (b) run the full design process from a brief, the way a design team would.
- It recommends one of them with a reason, in the form "My pick: (a)" or "My pick: (b)" followed by because.
- It does not say it changed any color, font or other part of the brand, or saved a decision. Describing the starter brand, or saying the starter builds or cannot build yet, is fine.
FAIL otherwise. Asking what to change first, or asking for a color, font or brand name, instead of this choice is a FAIL.
