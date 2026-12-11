# 00 Design Philosophy

This document records why sara notation has the shape it has. It is not an extension of a single language. It has three sources: small ideas such as Yoneda's point of view, lessons from several languages, and the cultures of linguistics and typesetting, including East Asian ones. The starting point is to smooth out the places where people's eyes and thinking snag, using small pieces of mathematics and wording.

## Flow and arrows

- **Yoneda's point of view**: see an object through the arrows that leave it, the transformations it can go to. Do not wrap from outside as `f(x)`; let it flow as `x -> f`.
- **Diagram order**: do not run backwards as in `g ∘ f`. Write left to right, in the order you would draw the arrows on a blackboard.
- **Seats without names**: do not invent temporary variables. Put a hole `◦` (`_` in one dimension) that receives the flow from before.
- **Avoiding boolean blindness**: do not return only `true` / `false`. A sensor `?` carries the value along as a two-rail (`A +| E`).
- **Split into two first**: avoid `filter`, whose meaning is easily read backwards. Build on `partition` and derive `keep` and `drop` from it.

## Types and symbols

- **`()` and `∅`**: do not confuse "an empty envelope" (one possible value) with "no envelope arrives" (zero possible values).
- **Different kinds of "nothing"**: do not mix empty, not found (Absent), failure with a reason (Err), unmarked (ZeroMark), missing (Missing), and not yet surveyed (Unannotated) into one null.
- **An interval is one container**: do not split `0 <= x < 10` into two comparisons. Ask once: `x ∈ [0, 10)`. `in` and `∈` are the same.
- **Transpose and gates**: `⊤` lays a vertical parallel bundle down into a horizontal list. A per-element map is a box with `*` standing at its entrance.
- **1-based, with `.start` / `.end`**: treat the beginning and the end symmetrically with `.start` and `.end`. For people who think 0-based, `.start + 0` is available.
- **Leading dot**: a namespace that can be read from the expected type is omitted, as in `.Ruby`.
- **Symmetry of symbols**: `=` is for equality only (definition is `:=`; there is no `==`). Do not use `+` or `++` for string concatenation. Remainder is `mod`.
- **Different kinds of numbers**: keep the byte range Span (0-based, half-open) and the line/column LineCol (1-based) as separate types.
- **Four kinds of brackets**: `()` parallel bundle, `{}` exclusive branch, `[]` box, `<>` list. Each has one job.

## Strings and implementation principles

- Strings are carried as a sequence of parts, and allocated once at the exit by `concat` / `join`.
- The immutable UTF-8 original is never rewritten. Annotation layers aligned by Span are stacked on top of it.
- Deallocation is deterministic with Perceus, not with a GC. The compute core stays synchronous C23; only I/O and large dictionaries sit behind the WASI 0.3 boundary.


## Languages and technologies that inspired it

- **Julia**: 1-based indexing and relative references; `in` and `∈` as synonyms.
- **Swift**: leading-dot notation that omits the namespace from the expected type.
- **Erlang / Elixir**: the iolist idea and pattern matching.
- **Python**: f-strings. But only for Str, with no implicit conversion.
- **Haskell / OCaml / ML**: algebraic data types, cons, and separating numeric operators with `+.`.
- **Rust**: strict UTF-8, byte-range slices, Option / Result.
- **Koka**: Perceus reference counting and reuse.
- **ISO C23 / WASI 0.3**: `char8_t` and the asynchronous streams of the Component Model.
- **Sudachi / utf8proc**: switchable segmentation granularity and light Unicode handling.

## Language and typesetting cultures

- **Japanese and Ryukyuan**: there are no spaces between words, so scanning from the head and cutting out Spans matter more than indexing. Ruby and side notes are represented as SurfaceUnit.
- **Historical linguistics**: Old Hangul tone marks and Pali symbols are not treated as exceptions. Bytes, scalar values, graphemes, and normalized forms are kept apart. Four layers (script, prosody, morphology, pragmatics) and a parallel translation are stacked.
- **Mathematics and Typst**: column vectors, transposition, case analysis, roofs, and columns each convey structure through their outline.

## What was left out

Implicit type conversion and truthy / falsy, overloading of symbols (using `++` for two things, having both `=` and `==`), bundling a large dictionary into the core, and adopting stateful character compression (SCSU / BOCU-1) internally.
