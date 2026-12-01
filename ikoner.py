#!/usr/bin/env python3
"""Skapar Ohm-labbets ikoner (favicon + manifest) utan tredjepartsbilder."""
import os
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
UT = os.path.join(HERE, "public")
ACCENT = (31, 111, 178)
PAPPER = (251, 247, 239)
GULD = (242, 176, 30)


def runda(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def rita(storlek, maskbar=False):
    S = storlek
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    pad = int(S * 0.02)
    runda(d, [pad, pad, S - pad, S - pad], int(S * 0.22), fill=ACCENT)
    # kretsens slinga
    ins = int(S * (0.26 if maskbar else 0.22))
    lw = max(2, int(S * 0.055))
    runda(d, [ins, ins, S - ins, S - ins], int(S * 0.10), outline=PAPPER, width=lw)
    # lampa (guld) på överkanten
    rad = int(S * 0.115)
    cx, cy = S // 2, ins
    d.ellipse([cx - rad, cy - rad, cx + rad, cy + rad], fill=GULD)
    # batteri på nederkanten: lång + kort vit stapel
    by = S - ins
    h1 = int(S * 0.14)
    d.rectangle([cx - int(S * 0.075), by - h1 // 2, cx - int(S * 0.075) + lw, by + h1 // 2], fill=PAPPER)
    d.rectangle([cx + int(S * 0.045), by - int(h1 * 0.35), cx + int(S * 0.045) + lw, by + int(h1 * 0.35)], fill=PAPPER)
    return img


def main():
    for namn, s, mask in [("favicon-48.png", 48, False), ("apple-touch-icon.png", 180, False),
                          ("icon-192.png", 192, False), ("icon-512.png", 512, False),
                          ("icon-maskable-192.png", 192, True), ("icon-maskable-512.png", 512, True)]:
        rita(s, mask).convert("RGB").save(os.path.join(UT, namn))
        print("skrev", namn)
    svg = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#1F6FB2"/>
  <rect x="14" y="14" width="36" height="36" rx="6" fill="none" stroke="#FBF7EF" stroke-width="4"/>
  <circle cx="32" cy="14" r="7" fill="#F2B01E"/>
  <rect x="27" y="44" width="4" height="10" fill="#FBF7EF"/>
  <rect x="35" y="47" width="4" height="4" fill="#FBF7EF"/>
</svg>
"""
    open(os.path.join(UT, "favicon.svg"), "w", encoding="utf-8").write(svg)
    print("skrev favicon.svg")


main()
