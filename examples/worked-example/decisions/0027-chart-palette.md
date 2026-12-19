# 0027 Chart palette: three colors, then comparison gray
Date: Dec 13, 2026. Decided by: the owner.
Context: Starting the data visualization set, the 0009 series colors were run through the dataviz palette validator and failed: forest and stone read as gray (chroma under 0.10), forest and ember blur for red-green colorblind readers, amber and stone are too close even for full color vision, and amber is a status color that can't double as a series.
Options (all passed every check on stone and card): (a) two colors, Alpine and ember, a third thing gray or small multiples; (b) three colors, Alpine, ember and a new chart-only glacier teal #0d9298; (c) four colors, Alpine, ember, pine #2b9667 and lupine #8c6ebd. Shown as the same three-lift trend chart.
Decision: (b). data-series-1 Alpine 700, data-series-2 ember 600, data-series-3 glacier #0d9298, in that fixed order, never cycled. data-comparison (stone 600, dashed or gray) for last period, a target or everything else. More than three things: small multiples, or name the line that matters and gray the rest. Status colors stay reserved for good, warning and error.
Principle served: Clear before clever; Works for everyone.
Rules out: a fourth series color, amber or forest as a series, generated hues, cycling colors.
