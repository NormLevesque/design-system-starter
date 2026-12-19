# 0023 Text fields: outlined box, label above
Date: Dec 13, 2026. Decided by: the owner.
Context: Form fields, starting with the strength app's weight box.
Options: (a) outlined box: 1px border-control edge, white inside, label above, the edge becomes a 2px Alpine focus ring while typing; (b) filled box: bg-sunken fill with a bottom line; (c) underline only. All 44px tall, label above, help line below, prefilled with last session's value (behavior rule 1). Drawn as styled spans so the chat could not restyle them.
Decision: (a). New role bg-field (white) for the inside of fields, so they stand out from the card.
Principle served: Clear before clever; Works for everyone (3:1 edge, label never disappears).
Rules out: placeholder-as-label, filled or underline-only fields, fields under 44px.
