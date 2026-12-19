# 0032 The session Dock is slim before logging and grows upward only while resting
Date: 2026-12-13. Decided by: the owner.
Context: On a small phone (390x667, iPhone SE class) the strength app's Reps left control sat about 60px behind the fixed 136px session Dock before logging. Most of that Dock was empty, reserved for the rest countdown. The card was already at minimum sizes.
Options: (a) Dock is the plain 76px with only Log set before logging; "Rest after this: 3 min" moves into the card; on Log set the Dock grows upward to 136 for the countdown, the primary staying at the same bottom position. (b) Accept one scroll on small phones. (c) Move the Reps left help line behind a tap (24px, not enough alone).
Decision: (a).
Principle served: design out the mistake: what you are about to tap never moves; space goes to inputs, not empty reserve.
Rules out: a fixed-height session Dock with empty reserved space. Amends the strength app's rest-dock answer (Q3 A, Dec 13): the rest-after line lives in the card, not the Dock. Growth is instant (no animation), and the primary's bottom edge and height never change.
