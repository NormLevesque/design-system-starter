# 0001 Start from the Tidepool starter brand
Date: Dec 15, 2026. Decided by: the starter, as a default for you to change.
Context: A design system needs values before anyone can see it. Tidepool is a made-up brand, so the kit builds and the preview works the moment it's installed. Every value here is a starting point. Replace any of them with a decision of your own, and the new record says which one it replaces.
Options: Ship empty tokens (nothing to look at until every decision is made), or ship one complete, accessible brand to change piece by piece. Picked the brand.
Decision:
- Color: a cool slate neutral, a deep teal main color (primary 700, #025f63, for buttons and links), a coral accent (accent 600, #ae3e30), and green, amber and red for success, warning and danger. Each is a ten-step range made in `scripts/make-scales.py` with even lightness steps.
- Type: Source Serif 4 for display headings, IBM Plex Sans for interface and body text. Both have the SIL Open Font License. Sizes 13, 16, 20, 25, 31, 39, 49, plus 64 and 80 for covers.
- Space: 4px steps (4, 8, 12, 16, 24, 32, 48, 64, 96).
- Corners: 8px, and fully round for pills.
- Motion: "settle" (200ms) for everyday changes and "celebrate" (360ms) for wins, and none when someone turns reduced motion on.
Principle served: works for everyone. Every text and background pair the system promises passes WCAG 2.2 AA, checked on every build.
Rules out: shipping a value that fails contrast, and a font without an open license.
