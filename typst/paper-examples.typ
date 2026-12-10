// さらさら記法: 紙面例題の Typst 試し組み
#set page(width: 190mm, height: auto, margin: 12mm)
#set text(font: ("IPAPGothic", "IPAGothic"), size: 11pt, lang: "ja")
#show heading: set text(size: 12pt)
#show math.equation.where(block: true): set align(left)

// 紙の記号
#let o = $circle.small$                          // 穴 ◦
#let nm(x) = math.upright(x)                     // 関数名は立体
#let bun(..rows) = math.mat(delim: "(", ..rows.pos().map(r => (r,)))   // 並列束(縦積み)
#let lst(..xs) = $chevron.l #xs.pos().join($,$) chevron.r$                 // ⟨ ⟩
#let ar = $arrow.r$
// 屋根: 左壁と上の線だけ、右は開く
#let roof(body) = box(
  stroke: (top: 0.6pt, left: 0.6pt), inset: (left: 4pt, top: 3pt, right: 1pt, bottom: 1pt),
  baseline: 30%, $body$)
// 札つきの屋根(map / 畳み込み)
#let tag(t, body) = $attach(#h(0pt), tl: #t) #roof(body)$
// センサーの2択: { の右上に T、右下に F
#let sensor(top, bot, body) = $attach(lr("{" #v(3.2em), size: #100%), tr: #top, br: #bot) #body$
#let tf = $bb(T)$
#let ff = $bb(F)$

= 例 1: reverse(屋根と畳み込み)

$ nm("reverse") := #o ar #tag($slash$, $arrow.t.b ar (:)$) $

= 例 2: 並列束と転置

$ x ar bun(#o ar f, #o ar g) ar h $
$ bun(a, b, c) attach(arrow.r.long, t: top) lst(a, b, c) $
$ bun(#o ar (+.), #o ar (-.)) ar top $

= 例 3: maximumBy?(センサーの2択)

$ nm("maxBy") k := #o ar ((1 ar k) < (2 ar k))? ar #sensor($nm("Up")$, $nm("Down")$, $vec(2, 1)$) $

$ nm("maximumBy?") k := #o ar (:)? ar
  #sensor(tf, ff, $mat(delim: #none, #o ar #tag($slash$, $nm("maxBy") k$) ar nm("inU"); #o ar nm("inD"))$) $

= 例 4: solve(条件ガード と where)

$ nm("solve") := #o ar
  cases(
    (D "<." 0.0)? & ar lst(),
    (D "=." 0.0)? & ar nm("negB") ar (#o "/." nm("twoA")) ar lst(#o),
    nm("else") & ar bun(nm("negB"), D ar sqrt(#hide[x])) ar bun(#o ar (+.), #o ar (-.)) ar top ar #tag($*$, $#o "/." nm("twoA")$)
  ) $
#h(1em) #box(width: 4em, line(length: 100%, stroke: 0.4pt))
$ D := b^2 "-." 4.0 a c, quad nm("negB") := 0.0 "-." b, quad nm("twoA") := 2.0 a $
