"""Typst のソースを、ビルドのときに SVG にする。ブラウザでは SVG を読むだけ。

1. フォントを .fonts/ に置く(サイトには載せない。SVG は字の形を線で持つので)。
   - New Computer Modern(本文と数式): typst-assets から取ってくる。
   - Noto Serif CJK JP: 絵の中で使う字だけに絞る(元は数十 MB あるので)。
2. public/typst/<hash>.typ(sara のブロック)を public/typst/<hash>.svg にする。
   通らなかったものは、ブラウザでは文字のまま出す。
3. docs の .typ のページを public/docs/<名前>-<n>.svg にする(1ページに1枚)。
4. public/pages.json に、描けたものを書き足す。

使い方: python3 scripts/draw.py [--cjk /usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc]
先に scripts/prepare.mjs を走らせておく。要るもの: pip の typst と fonttools。
"""
import argparse
import json
import pathlib
import sys
import urllib.request

import typst
from fontTools import subset
from fontTools.ttLib import TTCollection

SITE = pathlib.Path(__file__).resolve().parent.parent
PUB = SITE / "public"
FONTS = SITE / ".fonts"
ASSETS = "https://raw.githubusercontent.com/typst/typst-assets/main/files/fonts/"
NEWCM = ["NewCM10-Regular.otf", "NewCM10-Bold.otf", "NewCMMath-Regular.otf"]


def sources() -> list[pathlib.Path]:
    return sorted((PUB / "typst").glob("*.typ")) + sorted((PUB / "docs").rglob("*.typ"))


def jp_index(ttc: str) -> int:
    for i, font in enumerate(TTCollection(ttc).fonts):
        if "JP" in font["name"].getDebugName(1):
            return i
    return 0


def prepare_fonts(cjk: pathlib.Path) -> None:
    FONTS.mkdir(exist_ok=True)
    for n in NEWCM:
        if not (FONTS / n).exists():
            urllib.request.urlretrieve(ASSETS + n, FONTS / n)
    text = "".join(sorted({c for f in sources() for c in f.read_text(encoding="utf-8") if ord(c) > 0x7F}))
    if not (cjk.exists() and text):
        return
    opts = subset.Options()
    opts.font_number = jp_index(str(cjk))
    opts.layout_features = ["*"]
    opts.name_IDs = ["*"]
    opts.notdef_outline = True
    font = subset.load_font(str(cjk), opts)
    s = subset.Subsetter(opts)
    s.populate(text=text)
    s.subset(font)
    subset.save_font(font, str(FONTS / "NotoSerifCJKjp-subset.otf"), opts)


def to_svg(src: pathlib.Path) -> list[bytes]:
    out = typst.compile(str(src), format="svg", font_paths=[str(FONTS)], ignore_system_fonts=True, root=str(src.parent))
    return out if isinstance(out, list) else [out]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--cjk", default="/usr/share/fonts/opentype/noto/NotoSerifCJK-Regular.ttc")
    prepare_fonts(pathlib.Path(ap.parse_args().cjk))

    index = json.loads((PUB / "pages.json").read_text(encoding="utf-8"))
    drawn, failed = [], []
    for src in sorted((PUB / "typst").glob("*.typ")):
        try:
            (svg,) = to_svg(src)[:1]
            src.with_suffix(".svg").write_bytes(svg)
            drawn.append(src.stem)
        except Exception as e:  # 描けなければ文字のまま
            failed.append(f"{src.name}: {str(e).splitlines()[0] if str(e) else e}")
        src.unlink()
    index["sara"] = drawn

    for page in index["pages"]:
        if page["kind"] != "typst":
            continue
        src = PUB / "docs" / page["src"]
        try:
            names = []
            for n, svg in enumerate(to_svg(src), 1):
                name = f"{src.stem}-{n}.svg"
                (src.parent / name).write_bytes(svg)
                names.append(str(pathlib.PurePosixPath(page["src"]).parent / name).removeprefix("./"))
            page["svgs"] = names
        except Exception as e:
            failed.append(f"{page['src']}: {str(e).splitlines()[0] if str(e) else e}")

    (PUB / "pages.json").write_text(json.dumps(index, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"drawn": len(drawn), "failed": len(failed)}), file=sys.stderr)
    for f in failed:
        print("warning:", f, file=sys.stderr)


if __name__ == "__main__":
    main()
