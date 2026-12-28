#!/usr/bin/env python3
"""
Date: 28DEC2026
Author: Jung Minkyu
Purpose: 배너에 쓰는 글자의 윤곽선을 글꼴에서 뽑아 scripts/lettering.json에 저장한다.
"""
# The banners draw their large type as outlines, so it looks the same on every
# machine and never depends on an installed font. Run this only to add a glyph
# or change a typeface; build-banners.mjs just reads the JSON file.
#
#   pip install fonttools
#   FONT_DIR=/path/to/fonts python3 scripts/make-lettering.py
#
# Typefaces: Host Grotesk and Pretendard, both under the SIL Open Font License 1.1.
import json
import os

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONT_DIR = os.environ.get("FONT_DIR", os.path.expanduser("~/AppData/Local/Microsoft/Windows/Fonts"))
LATIN = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,:%+-&'\u2192"
FACES = {
    "display": ("HostGrotesk-ExtraBold.ttf", LATIN),
    "text": ("HostGrotesk-Bold.ttf", LATIN),
    "korean": ("Pretendard-SemiBold.otf", "정민규"),
}


def fmt(v):
    s = f"{v:.0f}"
    return "0" if s == "-0" else s


def kern_tables(font):
    if "GPOS" not in font:
        return []
    gpos = font["GPOS"].table
    lookups = sorted({i for r in gpos.FeatureList.FeatureRecord if r.FeatureTag == "kern" for i in r.Feature.LookupListIndex})
    out = []
    for i in lookups:
        for sub in gpos.LookupList.Lookup[i].SubTable:
            sub = sub.ExtSubTable if sub.LookupType == 9 else sub
            if sub.LookupType == 2:
                out.append(sub)
    return out


def advance(value):
    return getattr(value, "XAdvance", 0) or 0 if value else 0


def kerning(tables, left, right):
    for sub in tables:
        if left not in sub.Coverage.glyphs:
            continue
        if sub.Format == 1:
            for rec in sub.PairSet[sub.Coverage.glyphs.index(left)].PairValueRecord:
                if rec.SecondGlyph == right:
                    return advance(rec.Value1)
        else:
            k = advance(sub.Class1Record[sub.ClassDef1.classDefs.get(left, 0)].Class2Record[sub.ClassDef2.classDefs.get(right, 0)].Value1)
            if k:
                return k
    return 0


def face(filename, chars):
    font = TTFont(os.path.join(FONT_DIR, filename))
    cmap, glyphs = font.getBestCmap(), font.getGlyphSet()
    k = 1000 / font["head"].unitsPerEm
    tables = kern_tables(font)
    out = {"glyphs": {}, "kern": {}}
    for ch in chars:
        name = cmap[ord(ch)]
        pen = SVGPathPen(glyphs, ntos=fmt)
        glyphs[name].draw(TransformPen(pen, (k, 0, 0, -k, 0, 0)))
        out["glyphs"][ch] = [round(font["hmtx"][name][0] * k), pen.getCommands()]
    for a in chars:
        for b in chars:
            v = round(kerning(tables, cmap[ord(a)], cmap[ord(b)]) * k)
            if v:
                out["kern"][a + b] = v
    return out


if __name__ == "__main__":
    data = {name: face(*spec) for name, spec in FACES.items()}
    path = os.path.join(HERE, "lettering.json")
    with open(path, "w", encoding="utf-8", newline="\n") as fh:
        json.dump(data, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write("\n")
    print(path, os.path.getsize(path) // 1024, "KB", {k: (len(v["glyphs"]), len(v["kern"])) for k, v in data.items()})
