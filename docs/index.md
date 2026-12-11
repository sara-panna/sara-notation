# さらさら記法 (sara notation)

[English README](https://github.com/sara-panna/sara-notation#readme) · [English docs](en/index.md)

さらさら記法の紙面記法・設計思想・要件定義をまとめたリポジトリです。

さらさら記法は、紙にペンで書く2次元の記法です。紙が正本です。この記法で書くパイプライン中心の言語を **sara** と呼びます(以前は PN, Pipe Notation)。
このリポジトリは、さらさら記法の概要、設計思想、紙面記法、要件定義をまとめたものです。実装の仕様(言語仕様、型、ランタイム、コンパイラ構成、未決事項、pipec の現状)は `sara-panna/sara-lang` に分けました。

出典: Google Docs「PN 言語 まとめ(統合版)」(2026-12-09 時点)。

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

## 元にした版

00 は V2、01 は V4、02 は v3.2(03 は SPEC v3.3 で、sara-lang 側)。経緯は「米田記法の魅力と背景」から取り、その後、会話ログの利用者側の質問を読んで経緯と v3.1 の決定を足しています。

## 統合にあたって変えた点

- v3.3 で省かれていた文字列の不変条件、C 構造体と関数宣言、`slice?` の境界ケース表、`.wit` の例を v3.2 から戻した。
- 表は行ごとの文に書き換え、言い回しを一部詰めた。長い例の一部は省いている。
- 02 は v3.2 に、`f x`、`fn`、`rec`、箱と2026年12月8日の決定を FR-13 から FR-17 として足した。
- 2026年12月8日に決めたレールの規則(`inU` / `inD`、条件の `?`、分配則の廃止、→✓、`◦` で始める定義)を本文に反映した。`by` は不要になったので `maxBy` などを書き直し、`maximumBy` は `maximumBy?` に改名した。同じ日に、箱は矢印に乗せて実行する形にし、値を捨てる記号をやめた。

## 関連リポジトリ

- `sara-panna/sara-lang`: 実装の仕様(03 言語仕様と子タブ、未決事項、pipec の現状)
- `sara-panna/cotta`: stage0 の OCaml 処理系と旧 pipec の参考実装
