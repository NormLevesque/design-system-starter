# 0019 Button states, and design out the mistake
Date: Dec 13, 2026. Decided by: the owner.
Context: Buttons need states, and a rule for actions that aren't ready yet.
Options: First round: (a) stays usable and explains on tap, (b) faded with a hint, (c) hidden. The owner rejected (a): "I don't believe in intentionally letting someone make a mistake... that should be rare and shows poor UX decisions." Second round: (a) never not ready (the app fills in a sensible value, such as last session's weight), (b) the button names the next step and takes you there ("Enter weight", then "Log set"), (c) faded with the hint showing up front.
Decision: (a) as the rule, (b) as the fallback when no sensible value exists. Standing rule, the owner's: design out the mistake. An error after a tap is a design bug, not a message to write.
States (defaults shown, not contested): hover action-primary-hover (alpine-800); pressed alpine-900 with a 1px settle down; keyboard focus a 2px action-focus ring, 2px offset; working adds a spinner and keeps the label, aria-busy set; outline hover fills bg-sunken.
Principle served: Works for everyone; clear before clever.
Rules out: faded (disabled) buttons as the normal way to say "not yet"; errors that a default or a next-step button could have prevented; hiding an action until it is ready.
