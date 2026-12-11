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
| [02-requirements.md](02-requirements.md) | 02 要件定義: 何を満たすか |
| [02a-formatter-and-ide.md](02a-formatter-and-ide.md) | 02 の子: 整形と IDE 補助 |
| [history.md](history.md) | 設計の経緯: 何を選び、何を見送ったか |
| [spec-in-sara.md](spec-in-sara.md) | 試作: sara-lang の仕様を sara の式で書いて、日本語へ移す(AI の案) |
| [names.md](names.md) | 名前とユーモア: sara panna cotta の重ね読み、さらに C、愛さら |
| [patterns.md](patterns.md) | パタン: 育てるときに持っていたい心持ち(パタン・ランゲージの形) |

言語仕様・実装側: `sara-panna/sara-lang`。
