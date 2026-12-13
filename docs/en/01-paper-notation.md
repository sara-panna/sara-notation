# Paper Notation Guide

This page is a dictionary that gathers every way of writing in sara notation. If you are reading for the first time, it is easier to start from the [front page](index.md) and read in order. How to read the symbols aloud is in [Reading the symbols](../readings.md) (Japanese only).

The two-dimensional notation, written on paper with a pen (a mechanical pencil for drafting, for example), is the original of thought and meaning. Typesetting in Typst / LaTeX and the one-dimensional form you type are copies of it. The explanations on this page use paper forms. The code blocks of the examples, though, are written in the typed form, and on this site they appear as pictures in the paper form. In the typed form, the hole `◦` is `_`, `→` is `->`, `↦` is `|->`, `⟨ ⟩` is `< >`, and a roof is `[ ]` or `「 」`.

The priorities are that it can be drawn without strain on squared notebook paper, and that the eye does not have to go back when rereading. In your own notes, you may change symbols and names into your own words as long as the meaning stays ([Your own words](dialect.md)).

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
| **arm** | one path out of a fork `{ }`. In a 2-way fork the upper arm is success (𝕋 on paper, `Up` when typed) and the lower arm is failure (𝔽, `Down`) |
| **`inU` / `inD`** | at the end of an arm, put the value into the success row / the failure row and return it. On paper, `上` / `下` |
| **`(:)` and `(:)?`** | `(:)` joins a first value to a list. `(:)?` splits a list into its first value and the rest, and sends an empty list to the failure arm |

Other words that come up often on this page:

| Word | Meaning |
|---|---|
| **function** | steps that take a value and give back a value: `f`, `sum`, `sqrt` (square root), and so on. It goes after the arrow `→` |
| **type** | the kind of a value: `Int` (whole number), `Float` (decimal), `A*` (a list of A), and so on. Written after the `:` that follows a name |
| **error** | the computer finding, before anything runs, a place where the kinds do not match or a rule is broken, and stopping there (a compile error, a type-check error) |
| **pattern** | a way of naming the contents by looking at a value's shape at a fork. `Up(h \| t)` calls the head of the list `h` and the rest `t` |
| **map** | using the same steps on each item of a list |
| **fold** | taking in a list one item at a time from one end and gathering it into one value (a sum, for example). Taking in from the left end is a left fold |
| **recursion** | steps that call themselves |
| **sum (of types)** | a value that is "either A or E", written `A +\| E`. Often used for success (A) or failure (E) |
| **record** | a tuple whose values have names: `( name: … \| age: … )` |

## The four kinds of brackets

| Bracket | Role |
|---|---|
| `( )` | tuple: values stacked vertically |
| `{ }` | fork: sends the incoming value down exactly one of the paths |
| `[ ]` / `┌──` (`「 」` also allowed) | roof: keeps steps for later. Depending on the mark on its shoulder, it becomes a function or is used on each item of a list |
| `⟨ ⟩` | list: values of the same kind laid out across, written `A*` as a type. `⟨1, 2, 3⟩`, no comma at the end |

## Rules of the tuple

Each row is an independent expression. There is no implicit conversion that guesses whether a row is a function name or a value. A row that uses the incoming input needs a hole.

```
x -> ( _ -> f | _ -> g ) -> h
```

Put `x` into a tuple, pass it through `f` in the upper row and `g` in the lower row, and flow the finished tuple of two into `h`.

A row without a hole does not use the value that flowed in; it is a row with a fixed value (you can see it as `() → A`, giving A with no input). Its type stays `A`, though, and is not `() => A`. A named item of the input is written `◦_name` (a small upright subscript at the lower right of the hole), and a bare `.name` is for constants only.

Records are also made with round brackets. There is no way to rewrite only part of one; you make a new record. Example: `user -> ( name: _.name | age: _.age + 1 )`.

## The three arrows

| Paper | Role |
|---|---|
| `→` | flows values left to right |
| `⇒` | marks a function inside a type: `A ⇒ B` means "takes A, gives back B" |
| `↦` | receives a fork's pattern or the input of `fn` on the left and passes it to the expression on the right |

## Applying by writing side by side

`f a`, a function and a value written side by side with a space, means giving `a` to `f` (juxtaposition). `f a b` is grouped from the left as `(f a) b`. It can be written only when the result after giving is still a function (when passing settings).

> [!IMPORTANT]
> The last piece of data you receive is always flowed with `→` (`d → sqrt`, not `sqrt d`). A value with a tag is the same: build one by flowing the content, as in `( head: n | tail: t ) -> Cons` (a tag with no content is written plainly, `Empty`).

Things written side by side group before `→` does, so a function can carry its settings inside a flow, as in `xs → keep (in <"A", "B">?)`.

## Holes, discarding, and tuple operations

- **Hole `◦`**: the seat for the value itself that flows in from before. Used as in `(◦ - 1)`, `(◦ mod 2 = 0)?`, `⟨◦⟩`. By hand, distinguish it from a 0 (a slashed zero is recommended).
- There is no dedicated symbol for discarding a value. You may silently discard only at the head of a row and at the head of an arm of a fork; discarding in the middle of a flow is a compile error. `()` is the empty value itself. To return a failure from an arm without keeping the value, write `Down |-> () -> inD`.
- An arm that uses its input must receive it with one of `◦`, ①②, or a pattern. To put the incoming value on the failure side, write `Down |-> _ -> inD`. A form that puts only a function, like `Down |-> inD`, is an error.
- **①, ②, …, ⑳**: take out the n-th component of a tuple. They work by position whether or not the tuple has labels (for a labeled tuple, the order of declaration). They mean the same as the hole subscripts `◦_1`, `◦_2`, and either may be written (for more than three components, write `◦_4`). For a named component, a single-letter name can also use a circled letter `ⓐ` (same meaning as `◦_a`). It can be used only when the input type has a component labeled `a` (when the signature binds `a` to the input, as in `(a: Float | b: Float | c: Float) => …`); otherwise it is a type-check error. A variable `a` is accessed by writing `a`, and a hole is always about the input, so `ⓐ` never gets mixed up with a variable.
- **↕** (word form `上下`, "up-down"): swaps the top and bottom of a 2-element tuple.

## Transpose

`⊤` moves a tuple stacked vertically into a list laid out across (it is the transpose sign, not the letter T). For example, the tuple `(a | b | c)` stacked vertically becomes `⟨a, b, c⟩` by `⊤`. Only a tuple whose contents all have the same type can be moved (from `Aⁿ`, n stacked, to the list `A*`).

The example below turns 1, 2, 3 stacked vertically into the list ⟨1, 2, 3⟩.

```
( 1 | 2 | 3 ) -> ⊤
```

## Roofs and steps used as a whole

Stand a mark on the roof's left shoulder and draw a roof to the right from the left wall. The initial value of a fold goes at the lower left, and nesting steps down one level. The direction is set by the axis of the slash; the arrowhead is the writer's taste.

The example below uses a roof with `*` on its shoulder to double each of `⟨1, 2, 3⟩` (the answer is `⟨2, 4, 6⟩`).

```
doubled := <1, 2, 3> -> *[ _ * 2 ];
```

| Role | Paper |
|---|---|
| **map**: use on each item of a list | `*┌──` |
| **left fold** (typed name `fold_left`) | `↗┌──` (`↙` and `/` also allowed) |
| **right fold** (typed name `fold_right`) | `↖┌──` (`↘` and `\` also allowed) |

## Boxes computed later

A roof with nothing on its shoulder, `[ expr ]`, holds steps that are kept rather than computed right away, and its type is `() => A`. A box that takes input gets `fn` on its shoulder and is written `fn [ ◦ + 1 ]` or `fn [ x |-> x + 1 ]` (type `A => B`). Using the input `◦` in a box with nothing on its shoulder is an error. Boxes with `*`, `/`, or `\` on the shoulder do not take `fn`. On paper too, when drawing the roof is a nuisance, you may write plain brackets `[ ... ]`. The position and meaning of the shoulder are the same as for a roof. Putting it on an arrow runs it; if you do not, it can be carried around as a box. There is no dedicated symbol for running. Running the same box twice computes twice.

The only thing you can write above an arrow is something you have put in a roof (a box). An expression that is not a box is placed in the flow.

## fn and rec

When you want values from both inside and outside a box and a hole cannot tell them apart, or when you want to name the contents by a value's shape, write `fn [ (x | y) |-> (x * 2) + y ]`. Recursion puts `rec` in front. For mutually calling functions, connect the second and later ones with `and`. Anonymous recursion is `rec [ self |-> ... ]`. A function that calls itself as its very last step becomes, inside the computer, one loop going round the same place (the calls do not pile up).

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

A function whose name ends with `?` looks at a value and sends it to either the success row or the failure row. In this notation, that is called a sensor.

```mermaid
flowchart LR
  X["A +| E"] --> S{"branch { }"}
  S -->|"T upper (Up)"| U["success arm"]
  S -->|"F lower (Down)"| D["failure arm"]
```

To receive the two rows of success and failure (`A +| E`), put a double-struck 𝕋 at the upper right of `{` and 𝔽 at the lower right. To give names to the content, on paper put brackets right after 𝕋, as in 𝕋(h | t), and write the body from the row below. You may write a note for people in place of 𝕋 / 𝔽, for example `List(h | t)` at the upper right of `(:)?{` and `Empty` at the lower right. The compiler does not check notes. `Up` and `Down` are names set aside for the arms of a 2-way fork, so you cannot use them as names for your own tags. When you want to continue on a new line while keeping the two rows, even in two dimensions we recommend closing each arm with `inU` / `inD`, and opening again with `{` on the next line.

A type memo is put in the middle of a flow, as in `x -> : A* -> f` (on paper, small, under the arrow). It passes the value through unchanged, and the compiler checks that the type matches. It can be omitted.

The condition-asking `?` (such as `(① < ②)?`) flows the input unchanged to both the T side and the F side (`A => A +| A`). The extracting `?` (such as `(:)?` and `at?`) flows the extracted value to the T side and `()` to the F side.

To use the content of an `A +| E`, open it with `{ }`. There is no way of taking the content out that just stops when it is not there. Returning or passing it as two rows is up to you.

On paper, `→✓` (typed as `->?`) advances only the success side, keeping the two rows. If the next name ends with `?`, the success or failure is returned by that processing; otherwise the result is wrapped in `inU`. The name of a function that returns success or failure must end with `?`, and a function that does not must not have one. If you break this, it is a compile error.

There is no rule that hands the values of a tuple out to each arm by itself (the distributive law). A value you carry into an arm gets a name.

## Forks with three or more ways

Line up `tag ↦ action`. The `◦` to the right of `tag(pattern) ↦` is the content with one tag taken off. A pattern only gives names; the content does not flow by itself (to flow it, write `Val(x) |-> _ -> f`). An `_` in brackets skips over a part. `∅` is for types only and is not used in value patterns.

The example below chooses the words to return by the color of a traffic light.

```
signal -> { Red |-> "止まれ" ; Yellow |-> "注意" ; Green |-> "進め" }
```

(The strings mean "stop", "caution", and "go".)

## Intervals, membership, and annotation

On paper, write them as mathematics does: `[a, b]`, `[0, 10)`, `(0, 10]`, `[.start + 1, .end - 1]`. Membership is `∈` or `in`, written right after the arrow, as in `x → ∈ [0, 10)?`, `x → ∈ S?`, `x → ∈ Even?`, as one whole sensor. Other conditions are enclosed in brackets, like `(◦ < 10)?`. The form `x ∈ [0, 10)?`, with a left side and a `?` attached, is an error.

An ad hoc condition written as `(◦ mod 2 = 0)?` flows the original x that passed to the T side.

Ruby goes right above its base characters (for example 天「てぃん」), and under the original text the layers of the letters, the tone of the sounds, the word forms, and how the words are used are stacked and aligned. How to write the mark for "nothing written here" (the zero marker) is not decided yet (the current ideas are in [pattern 4, "nothing that is there"](../patterns.md#4-ないがある-), Japanese only).

## Handwriting abbreviations

These are not formal rules. They are ways of writing that people and LLMs can read uniquely on paper. Do not abbreviate when it would not be unique.

- **Telling a hole from `o`**: when they cannot be told apart, draw a line under the hole. The meaning is the same as `◦`.
- **Shortening subscript names**: `◦_kept` and `◦_dropped` may be written `◦_↑` and `◦_↓`, for example.
- **Vertical tuple in a pattern**: inside a tag, `𝕋(p | rest)` may be written by stacking the tuple vertically, with `rest` under `p`.
- **Horizontal line between arms**: a line separating the arms of a 2-way `{ }`. The meaning does not change.
- **Evaluation bar**: `k|_x` means `x → k` (apply `k` to `x`). Use it only when `x` is a value, so it does not get mixed up with the mathematical `f|_A` (restriction to `A`).
- **`this`**: inside the body of a `rec`, calls the function being defined, with its own arguments (`① → this` is `① → sortBy k`). It is not part of the language's vocabulary (`self`, `this`, and ↻ settled on `rec`; see [history.md](history.md)).
- **`上` / `下`** ("up" / "down"): when continuing to the next `{ }` while keeping the two rows of success and failure, close the end of each arm with `→ 上` or `→ 下` (the Japanese-text form of `inU` / `inD`; different from the swap `上下` (↕) of a two-element tuple).

## Example: absolute value

If it is less than 0, flip the sign; otherwise return it as it is.

```
abs : Int => Int;
abs := _ -> (_ < 0)? -> { Up |-> (0 - _) ; Down |-> _ };
```

## Example: variance

Go over the list once with a left fold, accumulating the count, the sum, and the sum of squares, then compute "mean of squares − square of the mean". On paper, the initial value `(0 | 0 | 0)` goes at the roof's lower left. Why this formula gives the variance is in [Following "why" inward](why.md#box-2-the-variance-formula). (ひとりずつ is "one by one", ため "the pile", 分散 "variance".)

```
ひとりずつ : (Int | (Int | Int | Int)) => (Int | Int | Int);
ひとりずつ := fn [ (x | ため) |-> ため -> (n | s | q) |-> (n + 1 | s + x | q + (x * x)) ];

分散 : Int* => Int;
分散 := _ -> fold_left (0 | 0 | 0) ひとりずつ -> (n | s | q) |-> (q / n) - ((s / n) * (s / n));
```

Examples of programs that are not math problems, such as `reverse` and `maximumBy?`, are in [The same paper runs on a machine](runs.md#program-examples).
