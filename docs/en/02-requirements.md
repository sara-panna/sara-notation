# 02 Requirements (v3.2 + decisions of 8 December 2026)

The requirements that sara notation and the compiler pipec (ISO C23 output, WASI 0.3 support) must satisfy. The formatter and IDE support are in [02a-formatter-and-ide.md](02a-formatter-and-ide.md).

## Purpose

Reconcile agreement with the order in which people think and with their intuition against execution efficiency, through zero-copy UTF-8 processing and deterministic memory management. Remove off-by-one from 0-based indexing, ambiguous null, backwards nested calls, and operator overloading, using syntax and types.

## Intended uses

- Analysis and conversion of multilingual corpora (Japanese, Old Hangul, Pali, and ruby annotations for Ryukyuan).
- Streaming formatting into Typst / LaTeX and structured text.
- Running the same Wasm Component on a CLI (Wasmtime, etc.) and in a browser (jco, etc.).

## Cognitive requirements

- **Order of processing**: write left to right with `->` and prefix higher-order operation boxes.
- **Extract and exclude**: build on `partition` and derive `keep` and `drop`.
- **Inline predicates**: provide `oneOf?`, `all?`, `any?`, and `(_ mod 2 = 0)?`.
- **Symbols**: definition is `:=` and equality is `=`. `++` is for lists only, remainder is `mod`, and string joining is `concat` / `join` and `f"..."`.
- **"Nothing"**: abolish null and truthy / falsy, and separate into `Opt A`, `Res A E`, and `Annotation A`.
- **Ordinals and ranges**: 1-based (0 is forbidden) with `.start` / `.end`, ranges `..=` / `..<`, and `in` / `∈`.

## Functional requirements

- **FR-01 Strict UTF-8**: Str is valid immutable UTF-8. Non-UTF-8 from outside is isolated as Bytes or by U+FFFD replacement.
- **FR-02 Building strings**: no binary join operator. Join `Str*` with `concat` / `join`.
- **FR-03 Interpolated strings**: `f"..."` is desugared to `concat` by the parser, and embedded parts accept only Str.
- **FR-04 Explicit granularity**: forbid `s[i]`, and provide `sliceSpan?`, `unconsScalar?` / `uncons?`, `bytes` / `scalars` / `graphemes`, and `nfc` / `nfd`.
- **FR-05 1-based and relative references**: the beginning is 1 and the end is `.end`. 0 is rejected. Provide `Index.start` / `Index.end` and addition and subtraction.
- **FR-06 Leading dot**: resolve `.IDENT` from the expected type.
- **FR-07 Intervals and membership**: use `Range A` in common for `in` / `∈` and `slice?`.
- **FR-08 Sensors**: make `partition`, `keep`, `drop`, `oneOf?`, `all?`, `any?`, and inline predicates standard.
- **FR-09 Separation of types**: distinguish `()` and `∅`, and express missing and unmarked with `Opt`, `Res`, and `Annotation`.
- **FR-10 Corpus module**: separate `std.lang` from the core.
- **FR-11 External analyzers**: an analyzer with a large dictionary is an external provider, converted to Spans of UTF-8 bytes at the boundary.
- **FR-12 Consistency with paper**: holes, `⊤`, higher-order operation boxes, sensor branches, and `|->` can be mapped to one dimension without loss.
- **FR-13 Application and definition**: have `f x`, `fn`, and `rec` (mutual recursion is made a group with `and`). `f x` is only for when the result is a function (when passing settings), and the last piece of data is flowed with `->`. A definition, lane, or arm that uses the pipeline's input receives it by a name given with a hole `_`, ①②, or a pattern. When flowing the content, write `_ ->`; it does not flow automatically. Excluded are `fn [ x |-> ... ]`, which receives by name, and definitions that take everything as arguments on the left.
- **FR-14 Two rails**: open the content of `A +| E` with `{ }`. `->?` advances the success side keeping the two rails. Success or failure is returned with `inU` / `inD`, and the name of a function that returns success or failure ends with `?`. The condition `?` flows the input to both sides.
- **FR-15 Boxes**: a `[ ... ]` with no marker holds back evaluation and runs when put on an arrow. A function that takes input is written `fn [ ... ]`. The result is not remembered.
- **FR-16 What is an error**: silently discarding a value in the middle of a flow, negative number literals and unary `-`, and out-of-range literals are compile errors. Integer overflow is a runtime error (index addition and subtraction are as in NFR-06).
- **FR-17 What is not provided**: automatic insertion of the distributive law, a record update syntax, and a symbol for discarding values.

An image of how it is written:

```
msg := f"天({reading}) : {count -> show}";
x -> in (0 ..< 10)?;
x -> ∈ (0, 10]?;
xs -> keep (_ mod 2 = 0)?;
xs -> at? (.start + i);
xs -> slice? (.start + 1 ..= .end - 1);
fruits -> keep (oneOf? <"リンゴ", "ミカン">);

(* Zero-copy cutting with a Span obtained from an external analyzer *)
text -> ja.tokenize .ModeC
  -> *[ ( surface: (text | _.span) -> sliceSpan? | reading: _.reading | pos: _.pos ) ]
```

## Non-functional requirements

- **NFR-01 Memory**: no GC; Perceus. It can be verified that live = 0 at the end of all tests.
- **NFR-02 Efficiency**: `PnStr` is fixed at 16 B (SSO up to 14 B, zero-copy slices, an ASCII flag). `concat` / `join` allocate at most once.
- **NFR-03 Value types**: `PnIndex` 16 B, `PnRangeI64` 24 B, and `PnIndexRange` 40 B use no heap, and have the same size on 64-bit and wasm32.
- **NFR-04 Portability**: take ISO C23 as the base, and absorb differences in C11 and wasi-sdk with compatibility macros.
- **NFR-05 WASI**: the core is OS-independent synchronous code. Tail recursion becomes a loop.
- **NFR-06 Safety**: put `[[nodiscard]]` on functions that return ownership. Overflow of index addition becomes Invalid.

## Out of scope

Implicit type conversion and conversion to boolean, operator overloading, bundling a large dictionary into the core, and character compression of the internal representation (compression is left to the storage and communication layers).

## Roadmap and acceptance

- **Phase 1**: `pn_str.h`, `pn_index.h`, the parser, and bidirectional type checking. Size verification passes on 64-bit and wasm32, invalid UTF-8 is rejected, and live = 0.
- **Phase 2**: `nfc` / `nfd` / `graphemes` / `uncons?` with utf8proc or similar. Conforms to UAX #29.
- **Phase 3**: `std.lang`, WASI 0.3, and external morphological analysis. The same component runs to completion on a CLI and in a browser.
