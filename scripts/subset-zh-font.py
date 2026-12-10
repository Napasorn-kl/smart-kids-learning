#!/usr/bin/env python3
"""Build one small Noto Sans SC (500) font with only the characters this site uses.

Maintainer tool — run after adding Chinese content (needs `pip install fonttools brotli`):
    python3 scripts/subset-zh-font.py

Reads @fontsource/noto-sans-sc (SIL OFL 1.1) from node_modules, keeps CJK characters found in
content/ and src/ plus Latin/pinyin, and writes:
    src/assets/fonts/noto-sans-sc-subset.woff2
    src/assets/fonts/noto-sans-sc-subset.chars.txt   (checked by tests: every CJK char in content must be listed)
"""
import pathlib
import re
import tempfile

from fontTools import subset
from fontTools.merge import Merger
from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
FS = ROOT / "node_modules/@fontsource/noto-sans-sc"
OUT = ROOT / "src/assets/fonts"
CJK = re.compile(r"[　-〿㐀-䶿一-鿿豈-﫿＀-￯]")

chars: set[str] = set()
for folder in ("content", "src"):
    for f in (ROOT / folder).rglob("*"):
        if f.suffix in {".json", ".ts", ".tsx"} and "generated" not in f.parts:
            chars.update(CJK.findall(f.read_text("utf-8")))
# Regex range ends in code (e.g. /[\u3400-\u9fff]/ written literally) are not text.
cjk = sorted(c for c in chars if c not in {"\u3400", "\u9fff"})
# Latin, Latin-1 and Latin Extended (pinyin tone marks) for text inside lang="zh" elements.
extra = [chr(c) for c in range(0x20, 0x7F)] + [chr(c) for c in range(0xA0, 0x250)] + ["‘", "’", "“", "”", "…", "·"]
wanted = {ord(c) for c in cjk + extra}

css = (FS / "500.css").read_text()
blocks = re.findall(r"url\(\./files/([^)]+?\.woff2)\).*?unicode-range: ([^;]+);", css, re.S)


def in_range(cp: int, ranges: str) -> bool:
    for r in ranges.split(","):
        a, _, b = r.strip()[2:].partition("-")
        if int(a, 16) <= cp <= int(b or a, 16):
            return True
    return False


parts = []
with tempfile.TemporaryDirectory() as tmp:
    for name, ranges in blocks:
        need = [cp for cp in wanted if in_range(cp, ranges)]
        if not need:
            continue
        font = TTFont(FS / "files" / name)
        opts = subset.Options()
        opts.layout_features = ["*"]
        opts.notdef_outline = True
        opts.name_IDs = ["*"]
        s = subset.Subsetter(opts)
        s.populate(unicodes=need)
        s.subset(font)
        font.flavor = None
        p = pathlib.Path(tmp) / (name + ".otf")
        font.save(p)
        parts.append(str(p))
    merged = Merger().merge(parts) if len(parts) > 1 else TTFont(parts[0])
    merged.flavor = "woff2"
    OUT.mkdir(parents=True, exist_ok=True)
    merged.save(OUT / "noto-sans-sc-subset.woff2")

(OUT / "noto-sans-sc-subset.chars.txt").write_text("".join(cjk) + "\n", "utf-8")
size = (OUT / "noto-sans-sc-subset.woff2").stat().st_size
print(f"{len(cjk)} CJK characters from {len(parts)} source files → {size / 1024:.0f} KB")
