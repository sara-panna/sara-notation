# TODO

方針(2026-12-11、持ち主): sara-notation は紙の上のこと。sara-lang が実装の入口。
要件定義、整形と IDE 補助、仕様を sara の式で書く試作(と `spec/`)は sara-lang へ移した。

## 紙の上のこと

- [ ] `00-design-philosophy.md` の「文字列と実装の原則」の最後の項(Perceus、C23、WASI 0.3)を、実装の文書(sara-lang)へ移す。
- [ ] 英語版の docs の残りを整える(`patterns.md` は日本語のみ)。
- [ ] 名前とユーモア(`docs/names.md`、`Made w/ sarang ♥`)は、整理で削らない。

## 名前

- [ ] さらり(`saralib-std`)を `sarasaralib`(さらさらり)に改名するか決める。改名するなら、sara-lang の `compiler-architecture.md` と `language-spec.md` の参照を直す。repo の改名は持ち主が行う。

## 公開(GitHub Pages)

- [ ] リポジトリの設定で Pages を有効にする(Source: `main` ブランチの `/docs`)。持ち主が行う。
- [ ] 公開後に `https://sara-panna.github.io/sara-notation/` を開いて、リンクと見た目を確かめる(テーマの取得は、ここでは通していない)。
- [ ] 本文に `{{` や `{%` を書くと Liquid が読んでビルドが落ちる。書くなら `{ {` と空けるか、実体参照にする。
