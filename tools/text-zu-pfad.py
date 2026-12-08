#!/usr/bin/env python3
"""Wandelt Text in einen SVG-Pfad um (mit HarfBuzz-Shaping, auch für Arabisch).
Aufruf: python3 tools/text-zu-pfad.py <font.ttf> <schriftgröße_px> <text>
Ausgabe: JSON {"d": "...", "width": breite_px}; Ursprung = linker Rand der Grundlinie.
Benötigt: pip install fonttools uharfbuzz
"""
import json, sys
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

font_path, size, txt = sys.argv[1], float(sys.argv[2]), sys.argv[3]
blob = hb.Blob.from_file_path(font_path)
face = hb.Face(blob)
hbfont = hb.Font(face)
buf = hb.Buffer()
buf.add_str(txt)
buf.guess_segment_properties()
hb.shape(hbfont, buf, {"kern": True, "liga": True})

tt = TTFont(font_path)
glyphs = tt.getGlyphSet()
order = tt.getGlyphOrder()
scale = size / tt["head"].unitsPerEm
pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.1f}")
x = 0
for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
    name = order[info.codepoint]
    tp = TransformPen(pen, (scale, 0, 0, -scale, (x + pos.x_offset) * scale, -pos.y_offset * scale))
    glyphs[name].draw(tp)
    x += pos.x_advance
print(json.dumps({"d": pen.getCommands(), "width": round(x * scale, 1)}))
