# Tables and flows

On the [first page](index.md) we flowed a value to the right with arrows: `7 → (−5) → (²) → (+3)`. This page adds one tool at a time. Each starts from a shape you already wrote in middle school.

## The hole ◦

How do you write "subtract x from 10"? `(−10)` would mean "subtract 10 from x".

You write the seat of the incoming value with the hole `◦`.

```text
x → (10 − ◦)      subtract x from 10
x → (◦ − 10)      subtract 10 from x
```

The hole is the seat where the value from the arrow before it sits. The `(−5)` on the first page is `(◦ − 5)` in the standard form.

> [!TIP]
> When the hole is at the left end, some people drop it: `(−5)` for `(◦ − 5)`, `(×3)` for `(◦ × 3)`. This is the dialect mentioned on the first page, and you may use it in your own notes. But `(−5)` can also read as "minus five", so write the `◦` when you show it to someone else or run it on a machine.

By hand, draw `◦` as a small circle so it does not look like the digit 0.

## Naming with :=

If you use the same flow again, give it a name.

```text
f := ◦ → (◦ − 5) → (◦²) → (◦ + 3)

7 → f      = 7
4 → f      = 4
```

`:=` is "define", `=` is "equals". Because they are different marks, `f := …` reads "let f be this" and `7 → f = 7` reads "7 through f equals 7".

The textbook's f(7) is `7 → f`: the value on the left, what you do on the right.

## Splitting in two: ( | )

You can split one value in two and flow both at the same time. Things stacked vertically are a **bundle**; each one is a **lane**.

```text
5 → ( ◦ × 2 )  → (① + ②)
    ( ◦ + 3 )

    ① upper lane: 10
    ② lower lane:  8   → add: 18
```

After the next arrow, `①` takes the upper lane and `②` the lower one. On one line, separate lanes with `|`: `5 → ( ◦ × 2 | ◦ + 3 ) → (① + ②)`. Vertical means "at the same time", horizontal means "time goes on".

The product of a sum and a difference shows up in this shape:

```text
x → ( ◦ + 2 | ◦ − 2 ) → (① × ②)   = x² − 4

check: x = 3 gives ( 5 | 1 ) → (① × ②) = 5, and 9 − 4 = 5
```

## A table of values: lists ⟨ ⟩ and "each"

Before drawing a graph in middle school, you wrote a table of values for x = −2, −1, 0, 1, 2. sara notation writes that table as it is.

```text
g := ◦ → (◦²) → (◦ × 2)                         y = 2x²

⟨−2, −1, 0, 1, 2⟩ → *[ ( ◦ | ◦ → g ) ]
                  = ⟨ (−2 | 8), (−1 | 2), (0 | 0), (1 | 2), (2 | 8) ⟩
```

- `⟨ ⟩` is a **list**: values of one kind laid out side by side.
- `*[ … ]` means "do the same to each one". On paper you draw a right-angle roof `┌──` over the steps instead of `[ ]`, with `*` on its left shoulder, like stamping everyone with the same stamp.
- `( ◦ | ◦ → g )` is a bundle with x in the upper lane and y in the lower lane.

The list that comes out is the table of values turned on its side.

| x | −2 | −1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| y | 8 | 2 | 0 | 2 | 8 |

g is not a formula for one use; it is a box you may stamp on anyone. "Use the same box again and again" keeps coming back on later pages.

## A hole vs. a name

In `( ◦ | ◦ → g )` the same person sat in both holes. Do these two give the same answer?

```text
3 → (◦ × 2) → (◦ + ◦)                 3 → 6 → 12
3 → x ↦ x → (◦ × 2) → (◦ + x)         3 → 6 → 9
```

They do not.

- `◦` is a seat whose occupant changes every time you cross an arrow. In the first line, 6 sits in both holes of `(◦ + ◦)`.
- `x ↦` puts a name tag on the incoming value (`↦` reads "receive"; some people draw its bar thick so it does not look like `→`). The tag stays on that value, so however many arrows you cross, `x` is 3.

You only need a name when you want to call "that first value" again later. Writing "let t = x²" in math is the same thing.

## The marks so far

| Mark | Reading | Meaning |
|---|---|---|
| `→` | then | flow the value on the left to the right |
| `◦` | hole | the seat of the incoming value |
| `:=` | define | give a name (`=` is "equals") |
| `( \| )` | bundle | stack and flow at the same time |
| `①` `②` | one, two | take the upper or lower lane of a bundle |
| `⟨ ⟩` | list | values of one kind side by side |
| `*[ ]` | each | do the same to everyone in a list |
| `↦` | receive | put a name tag on the incoming value |

Next: [Ask and split](sensor.md).
