# 0009 Color ranges, and status colors: forest, amber, crimson
Date: Dec 12, 2026. Decided by: the owner.
Context: Foundations, color. Adobe Leonardo built nine-step ranges against stone (#EFEAE1), each step set by contrast (1.06 to 13:1). The owner's picked colors are anchored exactly: alpine 700 #1D5C8F (5.88:1), ember 600 #A34E28 (4.77:1), forest 800 #2E4B3C (8.01:1), stone 900 #1F2421 for text. Generator: research/generate-scales.js; values: research/scales-candidates.json.
Options for warning and error (shown as messages on stone, beside ember for comparison):
- (a) amber and red (red 600 #C1392E sits close to ember)
- (b) gold and crimson
- (c) amber and crimson
Decision: (c). Ranges adopted: stone (neutral), alpine (main), ember (accent), forest (success), amber (warning), crimson (error). Red and gold are dropped.
Principle served: 2 clear before clever (a warning and a win never look alike), 5 works for everyone (step 600 and darker pass 4.5:1 on stone).
Rules out: ember for errors; a red close to ember; text in any step lighter than 600 on stone.
