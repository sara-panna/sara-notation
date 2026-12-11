# History of the Design

A record of what was chosen and what was set aside while the notation was being worked out.

## Starting point

The first topic was Nobuo Yoneda's notation `(x)f`. It reads left to right and matches the order of composition, but the trouble was that brackets pile up at the left end when nested. From there the talk spread to string diagrams, DOP and FP, languages suited to Japanese and Korean, and the notations of mathematics such as Julia and Lean, and it was decided to think about the paper notation first.

## Building the paper notation

Time goes horizontally and things that exist at the same time go vertically (the parallel bundle), resolved one at a time from the left. The separator is not a semicolon but the right arrow. Branches of a sum are not allowed to overlap, and the direct product is basically the shape of a vector. Numbers too are regarded as "functions that do not change".

## Recursion and writing types

Recursion settled on `rec`, after passing through `self`, `this`, and the loop symbol ↻. For the sum of types, `A + B`, `{ A ; B }`, and `+||` were compared and `+|` was chosen. `+` as a count of cases is easy to understand, but it is not something one is usually aware of, so a form that distinguishes lightly was chosen.

## Strings and lists

`++` is hard to recognize at a glance as string concatenation, so strings use `concat` and `f"..."`. Indexing is 1-based, and `.start` and `.end` were prepared for people used to 0-based (compared with `begin` / `end`).

## Subjects about language and writing

As subjects for testing the structure, the following were used: Tsugaru dialect, lyrics including Cantonese, Japanese lyrics, Old Norse, Pali, a Korean sutra, Middle Korean, and C code (`Q_rsqrt`). The goal is a structure in which any language can be expressed naturally, laying out the units of linguistic analysis side by side.

## Implementation and typesetting

It went on to a Python prototype (type inference, Perceus, flat closures, delayed release), a C slab allocator, and pipec. For conversion to Typst, the wishes were to get close to the look of handwriting and to draw `/.` as a fraction with a top and a bottom.

## Documentation

After making the requirements document, the specification, and the inspiration document, we went back to the fact that it had originally been about the paper notation, and made the paper the original and the one-dimensional notation one of its implementations.

## Roofs and folds

The postfix `(...)/` forced a return after reading the right end, so it became a box with a marker standing at the left. A right-angled roof was chosen over a square-root shape, because it is easier to draw with a mechanical pencil. For the arrow of a fold, both ↗ and ↙ are allowed, and the axis of the slash decides the direction. Map was also brought into the same box (the feeling of peeling off one layer of skin, like a dereference).

## Branches

Because `{` looks like simultaneous equations, a parallel arrangement, a 2-way split became T / F at the upper right and lower right, and three or more became ↦. At first `T(h | t) ↦ f` flowed the content automatically, but on 9 December 2026 this was changed so that flowing it always requires writing `_ ->`. On the same day, the one-dimensional markers were changed from `^T` / `_F` to `Up` / `Down`, and it was decided that tags are also built by putting them on an arrow. The original way of writing the condition-guard `if` was kept.

## Holes and terminators

The hole was changed from ― to ◦ (because it is confusable with subtraction and the fraction line). The holes for 2-bundles (＝, ◎) became unnecessary with the introduction of transpose `⊤`. For the terminator, the earth `—•` was kept, and `!` and `()` were allowed (later, discarding with `()` was dropped to prevent writing mistakes). The ⊣ idea was set aside.

## Intervals and predicates

The mathematical `[0, 10)` was chosen over line segments with black and white dots. Putting `∈` in front lets `(0, 10)` be told apart from a tuple. Remainder is `mod`, not `%`.

## Parallel bundles

The idea of "changing how to distribute by type" was set aside because it is not intuitive. For a while `( f | g )` was a syntactic sugar, but since the parser cannot tell functions from values it was abolished in v3.3. Thinking "constants are arrows too", the hole is seen as the connection port of the input.

## Arguments

The idea of receiving multiple arguments in a bundle (uncurrying) also came up, but the specification adopted currying and juxtaposition application.

## Typesetting

The LaTeX add-on of the document editor could not be used because of an authorization error, so we switched to a way of making images with Python. Final typesetting is left to Typst / LaTeX.

## Revisiting the rails

The distributive law was dropped from the notation because it is not visible on paper which lane it splits at. ✓ and ✓✓ are easy to misread by hand, so the arrow was made one, and the two are told apart by the `?` of the name.

It was decided that a box runs when put on an arrow, and the opening symbol `~` was removed. In a language with no side effects there is no point in discarding a value in the middle, so `—•` and `!` were also abolished, and silently discarding became an error. On 9 December 2026 it was decided that a box that takes input gets the `fn` marker. Just by looking at the left end you can tell whether it is a held-back procedure (`() => A`) or a function.
