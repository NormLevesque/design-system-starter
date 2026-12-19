# 0018 Buttons: solid, outline, text
Date: Dec 13, 2026. Decided by: the owner.
Context: First component family. Needs a clear order between the main action and the others.
Options: (a) solid Alpine main, ink outline second (border-control on clear), Alpine text third. (b) solid main, pale Alpine tint second (alpine-100 fill, alpine-800 text), text third. (c) solid main, text for everything else. Shown on the same workout card, 44px tall, 4px corners. (The first round of samples was restyled by the chat window and looked faint; the owner caught it and chose from the corrected drawing.)
Decision: (a). Primary: action-primary fill, action-on-primary text. Secondary: transparent with a 1px border-control edge and text-default label. Tertiary: text-link label, no edge. All 44px minimum height, radius-4, Inter 16/24 semibold, sentence case, verb first.
Principle served: Clear before clever (one blue fill per screen); grounded, not glossy (ink outline).
Rules out: more than one primary per screen; tinted secondary buttons; buttons under 44px tall.
