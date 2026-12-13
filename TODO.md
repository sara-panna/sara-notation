# TODO

方針(2026-12-11、持ち主): sara-notation は紙の上のこと。sara-lang が実装の入口。
要件定義、整形と IDE 補助、仕様を sara の式で書く試作(と `spec/`)は sara-lang へ移した。

## 紙の上のこと

- [ ] 英語版の docs の残りを整える(`patterns.md` は日本語のみ)。
- [ ] 名前とユーモア(`docs/names.md`、`Made w/ sarang ♥`)は、整理で削らない。

## 名前

- [ ] さらり(`saralib-std`)を `sarasaralib`(さらさらり)に改名するか決める。改名するなら、sara-lang の `compiler-architecture.md` と `language-spec.md` の参照を直す。repo の改名は持ち主が行う。

## 公開(GitHub Pages)

サイトは `site/`(Astro)で組み、`.github/workflows/pages.yml` が main に入るたびに出す。組み方は `site/README.md`。

- [ ] リポジトリの Settings > Pages で、Source を「GitHub Actions」にする。持ち主が行う。
- [ ] 公開後に `https://sara-panna.github.io/sara-notation/` を開いて、sara のブロックが Typst の絵になるか、LaTeX と mermaid が描けるかを確かめる(ブラウザでの描画は、ここでは確かめられていない)。
- [ ] Typst のコンパイラ(wasm)が約 28 MB ある。sara の絵があるページでだけ読むが、重ければ、ビルドのときに SVG にしておく形に変えるか決める。

