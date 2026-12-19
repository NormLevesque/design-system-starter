# 0022 Working state: spinning ring, and "Working" for screen readers
Date: Dec 13, 2026. Decided by: the owner.
Context: Independent QA flagged that the spinner rotates (motion rule 0013 allows only opacity and position) and that a busy button only sets aria-busy, which some screen readers don't announce.
Options: (a) spinning ring as the one motion exception, plus "Working" announced once; (b) spinning ring, no announcement; (c) a fading ring (within the motion rule) plus the announcement.
Decision: (a). The ring spins at 960ms and stops under reduced motion. A hidden status line inside the button says "Working" when busy starts.
Principle served: Works for everyone (rule 4, every tap gets an answer; rule 13, work like the apps people already use).
Rules out: any other rotating or scaling motion; a silent busy state.
