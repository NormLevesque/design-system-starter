#!/usr/bin/env python3
"""Makes the starter brand's ten-step color ranges (50 to 900) in OKLCH, so each step has an even lightness.
Writes them into tokens/primitives.tokens.json, and sets the shadows and scrim in tokens/semantic.tokens.json
to the darkest neutral. Run: python3 scripts/make-scales.py, then npm run build to check contrast.

To make a range your own, change its hue or chroma below. To keep an exact brand color, add it to ANCHORS:
that step becomes your hex exactly, and the rest of the range takes its hue."""
import json, math, pathlib

# name: (hue in degrees, peak chroma). The starter brand "Tidepool" is made up.
SCALES = {
    "neutral": (235, 0.018),   # cool slate
    "primary": (200, 0.13),    # deep teal
    "accent":  (30, 0.15),     # coral
    "success": (150, 0.10),
    "warning": (70, 0.13),
    "danger":  (15, 0.17),
}
# Exact colors to keep, by range and step. Example: {"primary": {"700": "#1d5c8f"}}.
# With more than one anchor in a range, the rest of the range takes the hue of the first one listed.
# The step a role uses is in tokens/semantic.tokens.json (buttons and links use primary 700).
ANCHORS = {}

STEPS = {"50": 0.985, "100": 0.955, "200": 0.92, "300": 0.86, "400": 0.76, "500": 0.64,
         "600": 0.52, "700": 0.44, "800": 0.36, "900": 0.25}

def oklch_to_srgb(L, C, h):
    a, b = C * math.cos(math.radians(h)), C * math.sin(math.radians(h))
    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    bb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    def enc(x):
        return 12.92 * x if x <= 0.0031308 else 1.055 * x ** (1 / 2.4) - 0.055
    return [enc(r), enc(g), enc(bb)]

def in_gamut(c):
    return all(-1e-6 <= x <= 1 + 1e-6 for x in c)

def srgb_to_oklch(hexv):
    def dec(x):
        return x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4
    r, g, b = (dec(int(hexv[i:i + 2], 16) / 255) for i in (1, 3, 5))
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_, m_, s_ = (x ** (1 / 3) for x in (l, m, s))
    L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_
    a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_
    bb = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
    return L, math.hypot(a, bb), math.degrees(math.atan2(bb, a)) % 360


def exact(hexv):
    hexv = hexv.lower()
    rgb = [int(hexv[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    return {"colorSpace": "srgb", "components": [round(x, 4) for x in rgb], "hex": hexv}


def color(L, C, h):
    # pull chroma in until the color fits in sRGB; ends and middle get less chroma than the peak
    if L >= 0.55:   # light steps: chroma falls off fast, so tints stay soft
        taper = max(0.08, 1 - ((L - 0.55) / 0.45) ** 1.3)
    else:           # dark steps: a slower fall-off keeps them rich
        taper = max(0.35, 1 - ((0.55 - L) / 0.35) ** 2 * 0.6)
    C = C * taper
    while C > 0 and not in_gamut(oklch_to_srgb(L, C, h)):
        C -= 0.002
    rgb = [min(1, max(0, x)) for x in oklch_to_srgb(L, max(C, 0), h)]
    hexv = "#" + "".join(f"{round(x * 255):02x}" for x in rgb)
    return {"colorSpace": "srgb", "components": [round(x, 4) for x in rgb], "hex": hexv}

p = pathlib.Path("tokens/primitives.tokens.json")
doc = json.loads(p.read_text())
for name, (h, c) in SCALES.items():
    anchors = ANCHORS.get(name, {})
    if anchors:   # the range takes the hue of the first anchored color
        _, ac, h = srgb_to_oklch(next(iter(anchors.values())))
        c = max(c, ac)
    doc["color"][name] = {step: {"$type": "color", "$value": exact(anchors[step]) if step in anchors else color(L, c, h)}
                          for step, L in STEPS.items()}
    print(name, " ".join(v["$value"]["hex"] for v in doc["color"][name].values()))
# the page background sits between steps 50 and 100 of the neutral range
doc["color"]["neutral"]["base"] = {"$type": "color", "$value": color(0.945, SCALES["neutral"][1], SCALES["neutral"][0])}
# a third chart color, apart from primary and accent
doc["color"]["chart3"] = {"$type": "color", "$value": color(0.55, 0.13, 300)}
p.write_text(json.dumps(doc, indent=2) + "\n")

# the scrim and the shadows use the darkest neutral, at their own transparency (other colors are left alone)
sp = pathlib.Path("tokens/semantic.tokens.json")
sem = json.loads(sp.read_text())
dark = doc["color"]["neutral"]["900"]["$value"]
def tint(node):
    if isinstance(node, dict):
        if "alpha" in node and "hex" in node:
            node["components"], node["hex"] = list(dark["components"]), dark["hex"]
        for v in node.values():
            tint(v)
tint(sem["color"]["bg"]["scrim"])
tint(sem["elevation"])
sp.write_text(json.dumps(sem, indent=2) + "\n")
