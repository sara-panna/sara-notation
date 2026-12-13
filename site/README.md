# site

`docs/` を GitHub Pages に出すためのサイトです。Astro で組みます(Starlight は使いません)。

ページの枠だけを前もって作り、本文はページを開いたときにブラウザが `docs/` のファイルを読み込んで描きます。

- Markdown: markdown-it
- sara のブロック(```sara と、言語名のないブロック): ビルドのときに cotta の `sara2typst` で Typst にし、さらに Typst で SVG にしておきます。ブラウザはその絵を読むだけです。描けないときは文字のまま出します。
- `.typ` のページ: ビルドのときに SVG にします(1ページに1枚)。
- ```latex: MathJax。もとの LaTeX は「LaTeX のソース」にたたみます。
- ```mermaid: mermaid。

Typst のフォントは、New Computer Modern と、絵に出てくる字だけに絞った Noto Serif CJK JP を `.fonts/` に置いて使います。SVG は字の形を線で持つので、フォントはサイトに載せません。

## 手元で組む

```sh
cd site
npm ci
node scripts/prepare.mjs --sara2typst ../../cotta/_build/default/sara2typst/sara2typst.exe
python3 scripts/draw.py         # pip の typst と fonttools、fonts-noto-cjk が要る
npm run dev                     # http://localhost:4321/sara-notation/
```

`--sara2typst` を渡さないか、`draw.py` を走らせなければ、sara のブロックは文字のまま出ます。

## 置き場所

- `scripts/prepare.mjs`: `docs/` を `public/docs/` に写し、ページの一覧 `public/pages.json` と Typst のソース `public/typst/<hash>.typ` を作る。
- `scripts/draw.py`: フォントを用意し、Typst のソースを SVG にして、`pages.json` に描けたものを書き足す。
- `src/scripts/render.ts`: ブラウザで本文を描く。
- `src/layouts/Base.astro`: 目次と本文の枠。目次の順は `docs/index.md` の表の順。

公開は `.github/workflows/pages.yml` が main に入るたびに行います。
