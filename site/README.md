# site

`docs/` を GitHub Pages に出すためのサイトです。Astro で組みます(Starlight は使いません)。

各ページは、ビルドのときに本文まで HTML にします(静的ページ)。JavaScript を動かさなくても、LLM や検索からも本文が読めます。開いたあとのページ移動は、Astro の ClientRouter が次のページの HTML を読み込んで本文を差し替えます(動的ロード)。

- Markdown: markdown-it
- sara のブロック(```sara と、言語名のないブロック): ビルドのときに cotta の `sara2typst` で Typst にし、さらに Typst で SVG にしておきます。絵は `<img>` で置き、もとの文字も同じ場所に残します(画面では隠し、読み上げやテキストでは読める)。描けないときは文字のまま出します。
- `.typ` のページ: ビルドのときに SVG にします(1ページに1枚)。
- ```latex: MathJax。HTML には LaTeX のまま入れ、ブラウザで絵にします。もとの LaTeX は「LaTeX のソース」にたたみます。
- ```mermaid: mermaid。HTML には文字のまま入れ、ブラウザで絵にします。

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
- `src/build/render.ts`: ビルドのときに、Markdown と `.typ` のページを HTML にする。
- `src/scripts/enhance.ts`: ブラウザで mermaid と LaTeX の絵を描く。
- `src/layouts/Base.astro`: 目次、本文、前へ / 次へ の枠。
- `src/pages.ts`: 目次を作る。`docs/index.md`(英語は `docs/en/index.md`)の `<!-- nav -->` と `<!-- /nav -->` のあいだの `###` 見出しがカテゴリ、表のリンクがページで、書いた順が目次と「次へ」の順になる。

公開は `.github/workflows/pages.yml` が main に入るたびに行います。
