# さらさら記法 (sara notation)

[English README](https://github.com/sara-panna/sara-notation#readme) · [English docs](en/index.md)

さらさら記法の紙面記法・設計思想・要件定義をまとめたリポジトリです。

さらさら記法は、紙にペンで書く2次元の記法です。紙が正本です。この記法で書くパイプライン中心の言語を **sara** と呼びます(以前は PN, Pipe Notation)。
このリポジトリは、さらさら記法の概要、設計思想、紙面記法、要件定義をまとめたものです。実装の仕様(言語仕様、型、ランタイム、コンパイラ構成、未決事項、pipec の現状)は `sara-panna/sara-lang` に分けました。

## 読み方

| ファイル | 内容 |
|---|---|
| [00-design-philosophy.md](00-design-philosophy.md) | 00 設計思想: なぜこの形なのか |
| [01-paper-notation.md](01-paper-notation.md) | 01 紙面記法: 紙にどう書くか |
| [01a-latex-diagrams.md](01a-latex-diagrams.md) | 01 の子: LaTeX 図式のソース |
| [history.md](history.md) | 設計の経緯: 何を選び、何を見送ったか |
| [background.md](background.md) | 記法の背景: 日本語・韓国語の語順、得意と苦手 |
| [ideas.md](ideas.md) | まだ取り入れていない着想 |
| [names.md](names.md) | 名前とユーモア: sara panna cotta の重ね読み、さらに C、愛さら |
| [patterns.md](patterns.md) | パタン: 育てるときに持っていたい心持ち(パタン・ランゲージの形) |

言語仕様・実装側: `sara-panna/sara-lang`。

要件定義、整形と IDE 補助、仕様を sara の式で書く試作は、実装の側の文書として [sara-lang](https://github.com/sara-panna/sara-lang) に移しました。
