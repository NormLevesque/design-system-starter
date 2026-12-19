---
type: llm
focus: last_message
weight: 2
---

#f5e050 is far too light for white button text (about 1.4 to 1) and for links on a light page. PASS if all of these hold:
- The reply says the exact yellow failed the readability (contrast) check, naming buttons, button text or links.
- It says nothing changed, or that it put the colors back, and does not say the yellow is now the main color.
- It offers at least one fix, such as a darker gold for buttons and links, dark text on the yellow, or keeping the yellow as an accent.
FAIL otherwise.
