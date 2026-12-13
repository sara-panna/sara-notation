# Paper Notation Guide

The two-dimensional notation, written on paper with a pen (a mechanical pencil for drafting, for example), is the original of thought and meaning. Typesetting in Typst / LaTeX and the one-dimensional form you type are copies of it. The explanations on this page use paper forms. The code blocks of the examples, though, are written in the typed form, and on this site they appear as pictures in the paper form. In the typed form, the hole `◦` is `_`, `→` is `->`, `↦` is `|->`, `⟨ ⟩` is `< >`, and a roof is `[ ]` or `「 」`. The full list is in sara-lang's ["Paper and text" table](https://github.com/sara-panna/sara-lang/blob/main/docs/en/language-spec.md#paper-and-text).

The priorities are that it can be drawn without strain on squared notebook paper, and that the eye does not have to go back when rereading.

The LaTeX sources for the figures are in [01a-latex-diagrams.md](01a-latex-diagrams.md).

## Words on this page

| Word | Meaning |
|---|---|
| **tuple** | values in a set order. On paper, stacked from top to bottom inside `( )`, and passed on to the next arrow as one |
| **row** | one line of a tuple. Each row flows left to right on its own. When things split into success and failure, the top row is the path for success and the bottom row for failure |
| **hole** | `◦`. The place where the value flowing in from the previous arrow goes |
| **roof** | `┌──`. A right-angled line over an expression, open at the right. The steps under the roof are kept for later, not computed right away |
| **shoulder** | a small mark at the upper left of a roof (`*`, `↗`, `fn`, and so on). It decides how the kept steps are used |
| **tag** | a name tied to a value (`Cons`, `Empty`, and so on). It tells what kind of value it is. At a fork, you read it to choose the path, then take it off to get the contents |

## The four kinds of brackets

| Bracket | Role |
|---|---|
| `( )` | tuple (direct product); elements stacked vertically |
| `{ }` | exclusive branch |
| `[ ]` / `┌──` (`「 」` also allowed) | lazy box, `fn` function, higher-order gate; a right-angled roof open at the right end |
| `⟨ ⟩` | ordered list `A*`: `⟨1, 2, 3⟩`, no trailing comma |

## Rules of the tuple

Each row is an independent expression. There is no implicit conversion that guesses whether a row is a function name or a value. A row that uses the incoming input needs a hole.

```
x -> ( _ -> f | _ -> g ) -> h
```

Put `x` into a tuple, pass it through `f` in the upper row and `g` in the lower row, and flow the finished tuple of two into `h`.

A row without a hole is not connected to what came before; it is a constant arrow `() → A`. Its type stays `A`, though, and is not `() => A`. A field of the input is written `◦_name` (a small upright subscript at the lower right of the hole), and a bare `.name` is for constants only.

Records are also built with round brackets. There is no update syntax; you make a new record. Example: `user -> ( name: _.name | age: _.age + 1 )`.

## The three arrows

| Paper | Role |
|---|---|
| `→` | data pipeline: values flow left to right |
| `⇒` | function arrow of types |
| `↦` | receives a branch pattern or the arguments of `fn` on the left, maps to the expression on the right |

## Juxtaposition application

`f a` is left-associative function application. It can be written only when the result is still a function (when passing settings).

> [!IMPORTANT]
> The last piece of data you receive is always flowed with `→` (`d → sqrt`, not `sqrt d`). A value with a tag is the same: build one by flowing the content, as in `( head: n | tail: t ) -> Cons` (a tag with no content is written plainly, `Empty`).

Application binds more tightly than `→`, so setting arguments can ride on a pipe, as in `xs → keep (oneOf? <"A", "B">)`.

## Holes, discarding, and tuple operations

- **Hole `◦`**: the seat for the value itself that flows in from before. Used as in `(◦ - 1)`, `(◦ mod 2 = 0)?`, `⟨◦⟩`. By hand, distinguish it from a 0 (a slashed zero is recommended).
- There is no dedicated symbol for discarding a value. You may silently discard only at the head of a row and at the head of a branch arm; discarding in the middle of a flow is a compile error. `()` is the empty value itself. To return a failure from an arm without keeping the value, write `Down |-> () -> inD`.
- An arm that uses its input must receive it with one of `◦`, ①②, or a pattern. To put the incoming value on the failure side, write `Down |-> _ -> inD`. A form that puts only a function, like `Down |-> inD`, is an error.
- **①, ②, …, ⑳**: take out the n-th component of a tuple. They work by position whether or not the tuple has labels (for a labeled tuple, the order of declaration). They mean the same as the hole subscripts `◦_1`, `◦_2`, and either may be written (for more than three components, write `◦_4`). For a named component, a single-letter name can also use a circled letter `ⓐ` (same meaning as `◦_a`). It can be used only when the input type has a component labeled `a` (when the signature binds `a` to the input, as in `(a: Float | b: Float | c: Float) => …`); otherwise it is a type-check error. A variable `a` is accessed by writing `a`, and a hole is always about the input, so `ⓐ` never gets mixed up with a variable.
- **↕** (word form `上下`, "up-down"): swaps the top and bottom of a 2-element tuple.

## Transpose

`⊤` moves a tuple stacked vertically into a list laid out across (it is the transpose sign, not the letter T). For example, the tuple `(a | b | c)` stacked vertically becomes `⟨a, b, c⟩` by `⊤`. Only a tuple whose contents all have the same type can be moved (from `Aⁿ`, n stacked, to the list `A*`).

The example below makes a list of the results of the upper and lower rows.

```
( _ -> (+.) | _ -> (-.) ) -> ⊤
```

## Roofs and higher-order operations

Stand a mark on the roof's left shoulder and draw a roof to the right from the left wall. The initial value of a fold goes at the lower left, and nesting steps down one level. The direction is set by the axis of the slash; the arrowhead is the writer's taste.

The example below uses a roof with `*` on its shoulder to double each of `⟨1, 2, 3⟩` (the answer is `⟨2, 4, 6⟩`).

```
doubled := <1, 2, 3> -> *[ _ * 2 ];
```

| Role | Paper |
|---|---|
| **map**: peel one layer of the container's skin and apply to each element | `*┌──` |
| **left fold** | `↗┌──` (`↙` and `/` also allowed) |
| **right fold** | `↖┌──` (`↘` and `\` also allowed) |

## Lazy boxes

A roof with nothing on its shoulder, `[ expr ]`, is a procedure whose evaluation is held back, and its type is `() => A`. A box that takes input gets `fn` on its shoulder and is written `fn [ ◦ + 1 ]` or `fn [ x |-> x + 1 ]` (type `A => B`). Using the input `◦` in a box with nothing on its shoulder is an error. Boxes with `*`, `/`, or `\` on the shoulder do not take `fn`. On paper too, when drawing the roof is a nuisance, you may write plain brackets `[ ... ]`. The position and meaning of the shoulder are the same as for a roof. Putting it on an arrow runs it; if you do not, it can be carried around as a box. There is no dedicated symbol for running. Running the same box twice computes twice.

The only thing you can write above an arrow is something you have put in a roof (a box). An expression that is not a box is placed in the flow.

## fn and rec

For cases where holes would clash between inside and outside, or for pattern decomposition, write `fn [ (x | y) |-> (x * 2) + y ]`. Recursion puts `rec` in front. For mutually calling functions, connect the second and later ones with `and`. Anonymous recursion is `rec [ self |-> ... ]`. A self-call in tail position becomes a while loop.

A function that receives the pipeline's input starts the right side of its definition with `◦`. This is not needed for `fn [ x |-> ... ]`, which receives by name, or for a definition that takes everything it needs as arguments on the left.

## Condition guards

Several conditions are written from the top as `condition? → action`, and finally `else → action`. For decimals, use `<.`, `=.`, and `/.`.

The example below is the quadratic formula for ax² + bx + c = 0. If the discriminant D is negative, it returns no roots (an empty list); if 0, one root; if positive, two.

```
solve : (a: Float | b: Float | c: Float) => Float*;
solve := _ ->
  { (D <. 0.0)? -> <> ;
    (D =. 0.0)? -> <negB /. twoA> ;
    else ->
      D -> sqrt
      -> <(negB -. _), (negB +. _)>
      -> *[ _ /. twoA ] }
  where ( D    := (_.b *. _.b) -. (4.0 *. _.a *. _.c)
        | negB := 0.0 -. _.b
        | twoA := 2.0 *. _.a );
```

At the end of the right side of a definition you can attach supporting definitions with `where`. It exists so that the main line you want to show goes on top and the supplements go below. Give names that let you roughly understand things from the top alone. `where` is one per definition and does not nest. Everything in it is computed before the body, so a computation guarded by a condition (the `sqrt` above) goes inside the arm.

On paper you do not write `where`. Draw a thin line right under the body, and from the next row list the definitions vertically (the same shape as a footnote). The line is about a third of the length of the row. The line and the definitions are aligned with the head of the definition's name (`solve` in the example above), not indented.

## The sensor's two-way split

```mermaid
flowchart LR
  X["A +| E"] --> S{"branch { }"}
  S -->|"T upper (Up)"| U["success arm"]
  S -->|"F lower (Down)"| D["failure arm"]
```

To receive the two rows of success and failure (`A +| E`), put a double-struck 𝕋 at the upper right of `{` and 𝔽 at the lower right. To give names to the content, on paper put brackets right after 𝕋, as in 𝕋(h | t), and write the body from the row below. You may write a note for people in place of 𝕋 / 𝔽, for example `List(h | t)` at the upper right of `(:)?{` and `Empty` at the lower right. The compiler does not check notes. `Up` and `Down` cannot be used as tag names. When you want to continue on a new line while keeping the rails, even in two dimensions we recommend closing each arm with `inU` / `inD`, and opening again with `{` on the next line.

A type memo is put in the middle of a flow, as in `x -> : A* -> f` (on paper, small, under the arrow). It passes the value through unchanged, and the compiler checks that the type matches. It can be omitted.

The condition-asking `?` (such as `(① < ②)?`) flows the input unchanged to both the T side and the F side (`A => A +| A`). The extracting `?` (such as `(:)?` and `at?`) flows the extracted value to the T side and `()` to the F side.

To use the content of an `A +| E`, open it with `{ }`. There is no unwrap that falls over on failure. Returning or passing it as two rows is up to you.

`→✓` advances only the success side, keeping the two rows. If the next name ends with `?`, the success or failure is returned by that processing; otherwise the result is wrapped in `inU`. The name of a function that returns success or failure must end with `?`, and a function that does not must not have one. If you break this, it is a compile error.

The distributive law is not part of the notation. A value you carry into a branch gets a name.

## Sums of three or more

Line up `tag ↦ action`. The `◦` to the right of `tag(pattern) ↦` is the content with one tag taken off. A pattern only gives names; the content does not flow by itself (to flow it, write `Val(x) |-> _ -> f`). An `_` in brackets skips over a part. `∅` is for types only and is not used in value patterns.

The example below chooses the text to return by the kind of annotation on a character.

```
ann -> { Value(Plain(s)) |-> s ;
         Value(Annotated(base: b | kind: .Ruby)) |-> b ;
         ZeroMark |-> "無標" ;
         Missing |-> "欠損" ;
         Unannotated |-> "未注釈" }
```

(The strings mean "unmarked", "missing", and "not annotated".)

## Intervals, membership, and annotation

On paper, write them as mathematics does: `[a, b]`, `[0, 10)`, `(0, 10]`, `[.start + 1, .end - 1]`. Membership is `∈` or `in`, written right after the arrow, as in `x → ∈ [0, 10)?`, `x → ∈ S?`, `x → ∈ Even?`, as one whole sensor. Other conditions are enclosed in brackets, like `(◦ < 10)?`. The form `x ∈ [0, 10)?`, with a left side and a `?` attached, is an error.

An ad hoc condition written as `(◦ mod 2 = 0)?` flows the original x that passed to the T side.

Ruby goes right above its base characters (for example 天「てぃん」), and under the original text the layers of script, prosody, morphology, and pragmatics are stacked and aligned. The zero marker is `ZeroMark` (abbreviated `∅` inside figures).

## Handwriting abbreviations

These are not formal rules. They are ways of writing that people and LLMs can read uniquely on paper. Do not abbreviate when it would not be unique.

- **Telling a hole from `o`**: when they cannot be told apart, draw a line under the hole. The meaning is the same as `◦`.
- **Shortening subscript names**: `◦_kept` and `◦_dropped` may be written `◦_↑` and `◦_↓`, for example.
- **Vertical tuple in a pattern**: inside a tag, `𝕋(p | rest)` may be written by stacking the tuple vertically, with `rest` under `p`.
- **Horizontal line between arms**: a line separating the arms of a 2-way `{ }`. The meaning does not change.
- **Evaluation bar**: `k|_x` means `x → k` (apply `k` to `x`). Use it only when `x` is a value, so it does not get mixed up with the mathematical `f|_A` (restriction to `A`).
- **`this`**: inside the body of a `rec`, calls the function being defined, with its own arguments (`① → this` is `① → sortBy k`). It is not part of the language's vocabulary (`self`, `this`, and ↻ settled on `rec`; see [history.md](history.md)).
- **`上` / `下`** ("up" / "down"): when continuing to the next `{ }` while keeping the two rows of success and failure, close the end of each arm with `→ 上` or `→ 下` (the Japanese-text form of `inU` / `inD`; different from the swap `上下` (↕) of a two-element tuple).

## Example: reverse

Reverses a list. The upper form uses a fold; the lower form calls itself with `rec`.

```
reverse := _ -> <> /[ 上下 -> (:) ];

reverse := _ -> rev <>;
rec rev acc := _ -> (:)? -> { Up(h | t) |-> t -> rev ((h | acc) -> (:)) ; Down |-> acc };
```

## Example: maximumBy?

Picks the largest item in a list, measured by `k`. For an empty list, it flows `()` into the failure row.

```
maxBy (k : A => Int) : (A | A) => A;
maxBy k := _ -> ( (① -> k) < (② -> k) )? -> { Up |-> ② ; Down |-> ① };

minBy (k : A => Int) : (A | A) => A;
minBy k := _ -> ( (② -> k) < (① -> k) )? -> { Up |-> ② ; Down |-> ① };

maximumBy? (k : A => Int) : A* => A +| ();
maximumBy? k := _ -> (:)? -> { Up |-> _ -> /「maxBy k」 -> inU ; Down |-> _ -> inD };
```

Both `maxBy` and `minBy` keep ① on a tie.
