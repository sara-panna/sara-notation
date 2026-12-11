# 00 Design Philosophy

Why sara notation has the shape it has. The starting point is to smooth out the places where people's eyes and thinking snag, using small pieces of mathematics and wording.

```mermaid
flowchart LR
  A["Small ideas<br/>Yoneda's view, etc."] --> S(("sara notation"))
  B["Lessons from<br/>several languages"] --> S
  C["Linguistics and typesetting<br/>incl. East Asia"] --> S
```

## Flow and arrows

| Idea | What it means |
|---|---|
| **Yoneda's view** | See an object by the arrows leaving it. Not `f(x)` but `x -> f` |
| **Diagram order** | No backwards `g ∘ f`. Write left to right, in the order you draw arrows on a blackboard |
| **Seats without names** | No temporary variables. A hole `◦` (`_`) takes the flow from before |
| **No boolean blindness** | Not just `true` / `false`. A sensor `?` carries the value on a two-rail `A +\| E` |
| **Split in two first** | Avoid `filter`, which reads both ways. Build `keep` and `drop` on `partition` |

## Types and symbols

| Idea | What it means |
|---|---|
| `()` vs `∅` | "An empty envelope" (one value) is not "no envelope" (zero values) |
| Kinds of "nothing" | Empty, Absent, Err, ZeroMark, Missing, Unannotated are not one null |
| An interval is one container | Not two comparisons `0 <= x < 10` but one question `x ∈ [0, 10)` (`in` = `∈`) |
| Transpose and gates | `⊤` lays a vertical bundle into a list. A per-element map is a box with `*` at its entrance |
| 1-based | `.start` and `.end` treat both ends alike. `.start + 0` for 0-based thinkers |
| Leading dot | Omit a namespace the expected type already tells (`.Ruby`) |
| Symmetry of symbols | `=` is equality only (definition is `:=`). No `+` or `++` for strings. Remainder is `mod` |
| Different kinds of numbers | Byte range Span (0-based, half-open) and LineCol (1-based) are separate types |
| Four brackets | `()` bundle, `{}` branch, `[]` box, `<>` list. One job each |

## Strings and implementation

- Strings travel as a sequence of parts and are allocated once, at the exit, by `concat` / `join`.
- The immutable UTF-8 original is never rewritten. Annotation layers aligned by Span are stacked on it.
- Deallocation is deterministic with Perceus, not a GC. The core stays synchronous C23; only I/O and large dictionaries sit behind the WASI 0.3 boundary.

## What inspired it

| From | Taken |
|---|---|
| **Julia** | 1-based and relative references; `in` and `∈` as synonyms |
| **Swift** | Leading dot that omits the namespace from the expected type |
| **Erlang / Elixir** | The iolist idea, pattern matching |
| **Python** | f-strings (Str only, no implicit conversion) |
| **Haskell / OCaml / ML** | Algebraic data types, cons, separate numeric operators with `+.` |
| **Rust** | Strict UTF-8, byte-range slices, Option / Result |
| **Koka** | Perceus reference counting and reuse |
| **ISO C23 / WASI 0.3** | `char8_t`, asynchronous streams of the Component Model |
| **Sudachi / utf8proc** | Switchable segmentation granularity, light Unicode handling |

## Language and typesetting cultures

| Culture | Effect on the design |
|---|---|
| **Japanese, Ryukyuan** | No spaces between words, so scanning from the head and cutting Spans matter more than indexing. Ruby and side notes are SurfaceUnit |
| **Historical linguistics** | Old Hangul tone marks and Pali symbols are not exceptions. Bytes, scalars, graphemes, and normalized forms are kept apart. Four layers (script, prosody, morphology, pragmatics) plus a parallel translation |
| **Mathematics and Typst** | Column vectors, transposition, cases, roofs, and columns each convey structure by outline |

## What was left out

- Implicit type conversion and truthy / falsy
- Overloaded symbols (`++` for two things, both `=` and `==`)
- A large dictionary in the core
- Stateful character compression (SCSU / BOCU-1) inside
