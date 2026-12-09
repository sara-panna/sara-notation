# PN 言語 まとめ

PN(Pipe Notation)は、紙にペンで書く2次元記法を正本とするパイプライン中心の言語です。
このリポジトリは、設計思想、紙面記法、要件、言語仕様、未決の論点、経緯、実装の現状を1か所にまとめたものです。

出典: Google Docs「PN 言語 まとめ(統合版)」(2026-12-09 時点)。Docs のタブ構成をそのままファイルに分けています。

## 読み方

| ファイル | 内容 |
|---|---|
| [docs/00-design-philosophy.md](docs/00-design-philosophy.md) | 00 設計思想: なぜこの形なのか |
| [docs/01-paper-notation.md](docs/01-paper-notation.md) | 01 紙面記法: 紙にどう書くか |
| [docs/01a-latex-diagrams.md](docs/01a-latex-diagrams.md) | 01 の子: LaTeX 図式のソース |
| [docs/02-requirements.md](docs/02-requirements.md) | 02 要件定義: 何を満たすか |
| [docs/02a-formatter-and-ide.md](docs/02a-formatter-and-ide.md) | 02 の子: 整形と IDE 補助 |
| [docs/03-language-spec.md](docs/03-language-spec.md) | 03 言語仕様: 字句と構文 (SPEC v3.3) |
| [docs/03a-types-and-stdlib.md](docs/03a-types-and-stdlib.md) | 03 の子: 型と標準ライブラリ |
| [docs/03b-runtime-and-wasi.md](docs/03b-runtime-and-wasi.md) | 03 の子: ランタイムと WASI |
| [docs/03c-core-and-execution-model.md](docs/03c-core-and-execution-model.md) | 03 の子: コアと実行モデル (v3.1 から) |
| [docs/03d-compiler-architecture.md](docs/03d-compiler-architecture.md) | 03 の子: コンパイラ構成 |
| [docs/03e-lexical-and-ir.md](docs/03e-lexical-and-ir.md) | 03 の子: 字句と中間表現 |
| [docs/open-issues.md](docs/open-issues.md) | 未決事項 |
| [docs/history.md](docs/history.md) | 設計の経緯: 何を選び、何を見送ったか |
| [docs/pipec-status.md](docs/pipec-status.md) | pipec の現状: 手元のコンパイラと仕様の差 |

## 元にした版

00 は V2、01 は V4、02 は v3.2、03 は SPEC v3.3。経緯は「米田記法の魅力と背景」から、実装の現状は ZIP(files3)から取り、その後、会話ログの利用者側の質問を読んで経緯と v3.1 の決定を足しています。

## 統合にあたって変えた点

- v3.3 で省かれていた文字列の不変条件、C 構造体と関数宣言、`slice?` の境界ケース表、`.wit` の例を v3.2 から戻した。
- 表は行ごとの文に書き換え、言い回しを一部詰めた。長い例の一部は省いている。
- 02 は v3.2 に、`f x`、`fn`、`rec`、箱と2026年12月8日の決定を FR-13 から FR-17 として足した。
- まだ決まっていない点は「未決事項」にある。
- 2026年12月8日に決めたレールの規則(`inU` / `inD`、条件の `?`、分配則の廃止、→✓、`◦` で始める定義)を本文に反映した。`by` は不要になったので `maxBy` などを書き直し、`maximumBy` は `maximumBy?` に改名した。同じ日に、箱は矢印に乗せて実行する形にし、値を捨てる記号をやめた。

## 関連リポジトリ

- `sara-panna/sara-lang`, `sara-panna/sara-std`, `cotta`: 現時点では未接続(このリポジトリの書き出しには不要だったため)。
