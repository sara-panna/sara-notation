# The same paper runs on a machine

Until now, every page has talked only about writing by hand on paper. This page talks a little about machines. What you write in sara notation also runs on a computer as it is, once you type it.

## Paper and the typed form

When you type, you write the paper symbols with characters on the keyboard.

| Paper | Typed | Reads |
|---|---|---|
| `→` | `->` | then |
| `◦` | `_` | hole |
| `↦` | `\|->` | catch |
| `①` `②` | `_.1` `_.2` (`①` `②` also work as they are) | one, two |
| `⟨ ⟩` | `< >` | list |
| 𝕋 / 𝔽 | `Up` / `Down` | upper path / lower path |
| roof with `*` on its shoulder | `map` | one by one |
| roof with `↗` on its shoulder, initial value at lower left | `fold_left initial` | combine from the left |
| the line below the body | `where` | underlay (dialect) |
| −2 | `0 - 2` | the typed form has no way to write a negative number |

The full correspondence is in the [Paper Notation Guide](01-paper-notation.md). On this site, examples written in the typed form are drawn as pictures in the paper form.

## Typing the first problem

`7 → (−5) → (²) → (+3)` from the [front page](index.md) becomes this when typed. In the typed form you cannot leave out the hole.

```sara
7 -> (_ - 5) -> (_ * _) -> (_ + 3)
```

sara's interactive environment `isara` shows the value after each arrow: the same values you wrote underneath on paper.

```text
  7              = 7  : Int
    -> (_ - 5)   = 2  : Int
    -> (_ * _)   = 4  : Int
    -> (_ + 3)   = 7  : Int
```

The same person (2) sits in both holes of `(_ * _)`. The difference between ◦ and a name, seen in [Tables and flows](first-look.md), runs as it is.

```sara
3 -> (_ * 2) -> (_ + _)
3 -> x |-> x -> (_ * 2) -> (_ + x)
```

The first line is 12, the second is 9.

## Variance and binary

The step-by-step computations in [Following "why" inward](why.md), such as the variance, run as they are too. The typed form needs a line giving the type before a name (a signature). `Int` is an integer and `Int*` a list of integers.

```sara
ひとりずつ : (Int | (Int | Int | Int)) => (Int | Int | Int);
ひとりずつ := fn [ (x | ため) |-> ため -> (n | s | q) |-> (n + 1 | s + x | q + (x * x)) ];

分散 : Int* => Int;
分散 := _ -> fold_left (0 | 0 | 0) ひとりずつ -> (n | s | q) |-> (q / n) - ((s / n) * (s / n));

二進 : Int* => Int;
二進 := _ -> fold_left 0 (fn [ (d | t) |-> (t * 2) + d ]);

main := ( <4, 6, 7, 8, 10> -> 分散 | <1, 1, 0, 1> -> 二進 );
```

The answer is `(4 | 13)`. (ひとりずつ is "one by one", ため "the pile", 分散 "variance", 二進 "binary".) `ひとりずつ` receives the arriving `x` and the accumulated `ため`, and opens `ため` into count, sum, and sum of squares.

If you have ever written a program that "adds one at a time to a total", it had the same shape as this `fold_left`.

## A branch

The non-overlapping arms and "the rest" from [Rules in the language of math](rules-as-math.md):

```sara
符号 : Int => Str;
符号 := _ -> { (_ < 0)? -> "負" ; (_ = 0)? -> "0" ; else -> "正" };
```

(符号 is "sign"; 負 "negative", 正 "positive".)

## Program examples

Examples that are not math problems are written the same way.

`reverse` puts a list in the opposite order. The first is written with `↗` (`fold_left`); the second calls itself with `rec` ("round and round" in the dialect).

```sara
reverse : A* => A*;
reverse := _ -> fold_left <> (:);
```

```sara
reverse : A* => A*;
reverse := _ -> rev <>;
rec rev : A* => A* => A*;
rec rev acc := _ -> (:)? -> { Up(h | t) |-> t -> rev ((h | acc) -> (:)) ; Down |-> acc };
```

`(:)` joins a head value and a list into a new list. `(:)?` is the sensor that splits a list into its head and the rest; an empty list goes down the lower path.

`maximumBy?` picks the item of a list that is largest when measured by `k`. For an empty list it sends `()` (the one value that means "nothing") down the lower path.

```sara
maxBy (k : A => Int) : (A | A) => A;
maxBy k := _ -> ( (① -> k) < (② -> k) )? -> { Up |-> ② ; Down |-> ① };

maximumBy? (k : A => Int) : A* => A +| ();
maximumBy? k := _ -> (:)? -> { Up |-> _ -> /「maxBy k」 -> inU ; Down |-> _ -> inD };
```

On a tie, `maxBy` keeps ①.

## To run it

The language specification is in [sara-lang](https://github.com/sara-panna/sara-lang); the tools that run it (`isara`, the C translator `sara2c`, and `sara2typst`, which draws the paper form) are in [cotta](https://github.com/sara-panna/cotta).

> [!NOTE]
> Of the examples on this page, the first problem, ◦ and names, variance and binary, the branch, and both `reverse`s were run in cotta's `isara` and their answers checked. Today's `isara` cannot yet run the whole spec; the typed roof `*[ ]`, `keep`, and others do not run yet.
