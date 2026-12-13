"""Typst で sara の絵を描くためのフォントを public/fonts/ に置く。

- New Computer Modern(本文と数式): typst-assets から取ってくる。
- Noto Serif CJK JP: 絵の中で使う字だけに絞る(元は数十 MB あるので)。

使い方: python3 scripts/fonts.py [--cjk /usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc]
public/typst/*.typ と docs の .typ を先に作っておく(scripts/prepare.mjs)。
"""
import argparse
import json
import pathlib
import urllib.request

from fontTools import subset
from fontTools.ttLib import TTCollection

SITE = pathlib.Path(__file__).resolve().parent.parent
OUT = SITE / "public" / "fonts"
ASSETS = "https://raw.githubusercontent.com/typst/typst-assets/main/files/fonts/"
NEWCM = ["NewCM10-Regular.otf", "NewCM10-Bold.otf", "NewCMMath-Regular.otf"]


def used_chars() -> str:
    files = list((SITE / "public" / "typst").glob("*.typ")) + list((SITE / "public" / "docs").rglob("*.typ"))
    chars = set()
    for f in files:
        chars.update(f.read_text(encoding="utf-8"))
    return "".join(sorted(c for c in chars if ord(c) > 0x7F))


def jp_index(ttc: str) -> int:
    for i, font in enumerate(TTCollection(ttc).fonts):
        if "JP" in font["name"].getDebugName(1):
            return i
    return 0


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--cjk", default="/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc")
    a = ap.parse_args()
    OUT.mkdir(parents=True, exist_ok=True)
    names = []
    for n in NEWCM:
        dst = OUT / n
        if not dst.exists():
            urllib.request.urlretrieve(ASSETS + n, dst)
        names.append(n)

    text = used_chars()
    cjk = pathlib.Path(a.cjk)
    if cjk.exists() and text:
        opts = subset.Options()
        opts.font_number = jp_index(str(cjk))
        opts.layout_features = ["*"]
        opts.name_IDs = ["*"]
        opts.notdef_outline = True
        font = subset.load_font(str(cjk), opts)
        s = subset.Subsetter(opts)
        s.populate(text=text + "ー・「」、。")
        s.subset(font)
        out = "NotoSerifCJKjp-subset.otf"
        subset.save_font(font, str(OUT / out), opts)
        names.append(out)
    (OUT / "fonts.json").write_text(json.dumps({"fonts": names}, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(json.dumps({"fonts": names, "cjk_chars": len(text)}, ensure_ascii=False))


if __name__ == "__main__":
    main()
