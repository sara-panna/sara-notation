# TODO

## 式を正本にする(spec-in-sara)

方針(2026-12-11、持ち主): 経緯と実装は日本語のまま、規則は sara の式を正本にする。背景は [docs/spec-in-sara.md](docs/spec-in-sara.md)。

- [ ] cotta の stage0 に、シグネチャの `[ データ => 結果 ]`(2026-12-11 の決定)の構文を足す。いまは「読めない文字があります: [」で落ちる。
- [ ] cotta に型検査を足す。署名がいまは読み飛ばされるので、式の約束(`uncons` の型など)を検査できない。
- [ ] `f"…"` と `concat` を stage0 に足す(補間文字列の脱糖の例を動かすため)。
- [ ] 規則の文を「式 / 読み下し / 日本語に残すこと」の三つ組にする。まず `language-spec.md` の「分岐」の節。
- [ ] `->?` の「名前が `?` で終わるかで型が変わる」を、式でどう書くか決める。
- [ ] 「ちょうど1つ成り立つ」(ガードの並列)を言う道具が sara にあるか決める。
- [ ] 式を置く場所を決める(sara-lang の `spec/` か、この repo の `spec/` のまま)。
- [ ] 読み下しの型紙を固める(式から日本語を機械で起こせるように)。

## 入口の文書(「sara を知らない開発者」向け)

- [ ] 検討中。何に使えるかが、最初の画面で分かる入口を考える。
- 方針(2026-12-11、持ち主): 名前の由来とユーモア([docs/names.md](docs/names.md)、`Made w/ sarang ♥` など)を、入口にも短く残す。整理で削らない。
- 方針(2026-12-11、持ち主): C23 への変換(sara2c)は一時的な出力先。sara2rust、sara2go なども検討中。入口には「Core から別の言語へ変換して動かす。いまの出力先は C23」と書く。検討中のものは、ないものとして書かない。

## 言語の約束と、出力先の都合を分ける

- [ ] `02-requirements.md` の C23 前提(冒頭の「ISO C23 出力」、NFR-02 から NFR-04)を、出力先ごとの文書(sara2c)へ移す。
- [ ] NFR-01(GC を持たず Perceus)は、言語の約束ではなく C 出力の都合。言語の約束は「値の意味はコピー(as-if)」(`sara-lang` の core-and-execution-model)に寄せる。
- [ ] `00-design-philosophy.md` の「文字列と実装の原則」の最後の項(Perceus、C23、WASI 0.3)を、実装の文書へ移す。
- [ ] 言語の約束の一覧を作る(値はコピー、不変、UTF-8 が妥当、あふれは止まる、末尾再帰でスタックを積まない)。どの出力先でも守るもの。
- [ ] 出力先との約束としての Core を、文書に置く(sara2rust、sara2go が受けるもの)。

## 名前

- [ ] さらり(`saralib-std`)を `sarasaralib`(さらさらり)に改名するか決める。改名するなら、sara-lang の `compiler-architecture.md` と `language-spec.md` の参照を直す。repo の改名は持ち主が行う。

## 公開(GitHub Pages)

- 状態(2026-12-11): README は英語の簡素な版、日本語の文書は `docs/` に移した。`docs/_config.yml` を置き、Jekyll 3.10(GitHub Pages と同じ系)でビルドが通ることまで確かめた。
- [ ] リポジトリの設定で Pages を有効にする(Source: `main` ブランチの `/docs`)。持ち主が行う。
- [ ] 公開後に `https://sara-panna.github.io/sara-notation/` を開いて、リンクと見た目を確かめる(ビルドは、テーマの取得を含めてここでは通していない)。
- [ ] 本文に `{{` や `{%` を書くと Liquid が読んでビルドが落ちる。書くなら `{ {` と空けるか、実体参照にする(`patterns.md` と `spec-in-sara.md` は直した)。
- [ ] 英語版の docs を作るか決める(いまは README だけが英語)。

## 役割の分け方(2026-12-11、持ち主)

方針: sara-notation は紙の上のこと。sara-lang が実装の入口。READMEはこの分け方に直した。

- [ ] 実装の色が濃い文書を sara-lang へ移すか決める: `02-requirements.md`(C23 出力、pipec、NFR)、`02a-formatter-and-ide.md`(整形と IDE)、`spec-in-sara.md`(仕様を sara の式で書く試作)。
- [ ] 移したら、sara-notation の `docs/index.md` と `docs/en/index.md` の表を直す。
