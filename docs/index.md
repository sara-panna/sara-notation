# さらさら記法 (sara notation)

[English README](https://github.com/sara-panna/sara-notation#readme) · [English docs](en/index.md)

さらさら記法は、紙にペンで書く、計算の手順の書き方です。値を左に置き、矢印で右へ流して書きます。紙が正本です。

```
x -> ( _ -> f | _ -> g ) -> h
```

`x` を2本に分けて、上は `f`、下は `g` に通し、また1つにまとめて `h` へ渡します。

## どこから読むか

- まず1つ読んでみたいときは、[はじめの一枚](first-look.md)。
- なぜこの形なのかを知りたいときは、[記法の背景](background.md)。
- 書き方を全部知りたいときは、[紙面記述ガイド](01-paper-notation.md)。

## ページ

| ファイル | 内容 |
|---|---|
| [first-look.md](first-look.md) | はじめの一枚: 小さな例を1つ、紙の形で読む |
| [background.md](background.md) | 記法の背景: 日本語・韓国語の語順、得意と苦手 |
| [01-paper-notation.md](01-paper-notation.md) | 紙面記述ガイド: 紙にどう書くか |
| [names.md](names.md) | 名前とユーモア: sara panna cotta の重ね読み、さらに C、愛さら |
| [00-design-philosophy.md](00-design-philosophy.md) | 設計思想: なぜこの形なのかの短いまとめ |
| [history.md](history.md) | 設計の経緯: 何を選び、何を見送ったか |
| [patterns.md](patterns.md) | パタン: 育てるときに持っていたい心持ち(パタン・ランゲージの形) |
| [01a-latex-diagrams.md](01a-latex-diagrams.md) | 付録: 紙面記述ガイドの図の LaTeX ソース |

## このリポジトリについて

このリポジトリは、さらさら記法の紙の書き方と考え方をまとめたものです。この記法で書く言語を **sara** と呼びます(以前は PN, Pipe Notation)。言語の仕様と実装(型、ランタイム、コンパイラ、要件定義、整形と IDE 補助)は [sara-lang](https://github.com/sara-panna/sara-lang) にあります。
