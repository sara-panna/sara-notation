# History of the Design

What was chosen and what was set aside while the notation was worked out.

```mermaid
timeline
  title How the notation grew
  Starting point : Yoneda's (x)f : brackets pile up on the left
  Paper notation : time across, simultaneity down : arrows as separators
  Language and tools : rec and +| : Python prototype : pipec
  2026-12-08 : drop the distributive law : one arrow ->? : boxes run on an arrow
  2026-12-09 : flow content with _ -> : Up / Down : fn on the shoulder
```

## Chosen and set aside

| Topic | Chosen | Set aside |
|---|---|---|
| Recursion | `rec` | `self`, `this`, the loop symbol ↻ |
| Sum of types | `+\|` | `A + B`, `{ A ; B }`, `+\|\|` |
| String joining | `concat` and `f"..."` | `++` (not obviously string joining) |
| Indexing | 1-based with `.start` / `.end` | `begin` / `end` |
| Roof | right angle (easy with a mechanical pencil) | square-root shape |
| Fold arrow | ↗ or ↙; the slash axis sets the direction | postfix `(...)/` |
| 2-way branch | T / F at upper and lower right | a bare `{` (looks like simultaneous equations) |
| 3+ way branch | list with `↦` | automatic flowing of the content (changed to `_ ->` on 12-09) |
| 1-D markers | `Up` / `Down` | `^T` / `_F` |
| Hole | `◦` | `―` (confusable with minus and fraction lines) |
| Holes for two-row tuples | made unnecessary by transpose `⊤` | `＝`, `◎` |
| Terminator | silently discarding is an error | earth `—•`, `!`, discarding with `()`, ⊣ |
| Interval | mathematical `[0, 10)` | segments with black and white dots |
| Remainder | `mod` | `%` |
| `( f \| g )` | "constants are arrows too"; the hole is the input port | a sugar (parser cannot tell functions from values; dropped in v3.3) |
| Distributing by type | not adopted | not intuitive |
| Arguments | currying and juxtaposition | receiving many arguments in a tuple (uncurrying) |
| Distributive law | dropped (you cannot see which row it splits) | automatic insertion |
| Arrow kinds | one `->?` (`→✓` on paper), told apart by whether the name ends in `?` | two, `→✓` and `→✓✓` (misread by hand) |
| Boxes | run when put on an arrow; `fn` on the shoulder if they take input | the opening symbol `~` |

## Background

- **Starting point**: Nobuo Yoneda's `(x)f` reads left to right and matches the order of composition, but brackets pile up at the left end when nested. The talk went on to string diagrams, DOP and FP, languages suited to Japanese and Korean, and the notations of Julia and Lean, and it was decided to think about the paper notation first.
- **Paper notation**: time goes across and simultaneity goes down (the tuple), resolved one at a time from the left. The separator is the right arrow, not a semicolon. Numbers are "functions that do not change". When defining `×2`, it first looked as if a sign for copying a value in two was needed, but seeing "the number 2 as a function that takes nothing and gives 2" made the copying sign unnecessary. Values and functions need no separate ways of writing.
- **Test subjects**: Tsugaru dialect, lyrics including Cantonese, Japanese lyrics, Old Norse, Pali, a Korean sutra, Middle Korean, and C code (`Q_rsqrt`). The goal is a structure that expresses any language naturally.
- **Implementation**: a Python prototype (type inference, Perceus, flat closures, delayed release), a C slab allocator, then pipec.
- **Typesetting**: for Typst, the wishes were to look like handwriting and to draw `/.` as a fraction. The LaTeX add-on of the document editor failed with an authorization error, so we switched to making images with Python. Final typesetting goes to Typst / LaTeX.
- **Documentation**: after the requirements, specification, and inspiration documents, we went back to the fact that it had been about the paper notation, and made the paper the original and the one-dimensional notation one of its implementations.
- **Roofs and folds**: map also became the same box (the feeling of peeling off one layer of skin, like a dereference).
- **Branches**: the condition-guard `if` kept its original form. On 9 December 2026 it was decided that tags too are built by putting them on an arrow.
- **Terminators**: with no side effects there is no point in discarding a value midway, so `—•` and `!` were also abolished.
- **Boxes**: on 9 December 2026 it was decided that a box that takes input gets `fn` on its shoulder. The left end alone tells you whether it is a held-back procedure (`() => A`) or a function.
- **Names**: on 2026-12-13, an LLM adviser, reading as someone with no tech background and middle-school math, named the parts from their roles alone, and the owner decided. Bundle became tuple (組, values in a set order), lane became row (段), and the two kinds of marker split into the shoulder (肩, the mark at a roof's upper left) and the tag (荷札, the name tied to a value). Hole and roof stayed. Math words are borrowed only when a middle-school reader already knows them. The earlier entries on this page were rewritten in the new names.
- **Rewriting the introduction**: on 2026-12-13, following the owner's words (writing by hand first, following "why" through nested formulas, a notation that reads as math), the introduction pages were rewritten. The front page now sets one ordinary math problem beside the textbook way of writing it. The program examples moved to the page "The same paper runs on a machine". The pages were rewritten more kindly from feedback by readers playing a role, and two dialects that came up there (dropping the hole as in `(−5)`, and pi / bu) are shown as an example of "you may put it in your own words": ways one of the readers playing a role (a high-school student) changed things in their own notes, not official rules ([pattern 5](../patterns.md#5-手で書いてなぜをたどる-), Japanese).
