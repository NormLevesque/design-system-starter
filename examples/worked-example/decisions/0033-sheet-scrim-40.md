# 0033 The screen behind a bottom sheet dims to stone-900 at 40 percent
Date: 2026-12-13. Decided by: the owner.
Context: The strength app's bottom sheet (All sets, check-ins, swaps) needs a scrim. The tokens had no translucent background.
Options: (a) 25 percent, screen stays readable. (b) 40 percent, context visible and the sheet clearly in front (the spec's proposal). (c) 55 percent, strongest focus, screen goes murky.
Decision: (b). New semantic token color.bg.scrim = stone-900 at alpha 0.4.
Principle served: mid-set glanceability: it must be obvious a sheet is open, without losing where you are.
Rules out: other scrim strengths per screen; blur behind sheets.
