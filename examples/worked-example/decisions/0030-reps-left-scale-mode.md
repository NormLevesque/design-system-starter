# 0030 Reps left uses Segmented buttons in a numeric scale mode
Date: 2026-12-13. Decided by: the owner.
Context: The strength app logs reps left (0 to 5+) after every set. Decision 0025 caps Segmented buttons at 4 choices; six numbered choices needed a home. The strength app's design pass left it to the design lead: a new scale picker, or a scale mode on the existing part.
Options: (a) SegmentedControl `scale` mode, up to 6 numeric choices in order, one joined row. (b) A separate ScalePicker part, six boxes with gaps. (c) RadioGroup, six rows.
Decision: (a).
Principle served: fewer parts, one tap per answer; a rating scale reads as one control, not six separate choices.
Rules out: a separate ScalePicker part. The scale mode is only for numbers in order (up to 6); words still follow 0025 (Segmented 2-4, RadioGroup 5-7, Select past 7).
