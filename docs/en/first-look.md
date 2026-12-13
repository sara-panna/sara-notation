# A first look

Let's read one small example in its paper form.

```
total := <1, 2, 3, 4, 5> -> keep (_ mod 2 = 0)? -> *[ _ * 2 ] -> sum;
```

In plain words: "from 1, 2, 3, 4, 5, keep the even ones, double them, and add them up." Read it one piece at a time.

| Paper | Reading |
|---|---|
| `total :=` | total is |
| `⟨1, 2, 3, 4, 5⟩` | from 1, 2, 3, 4, 5 |
| `→ keep (◦ mod 2 = 0)?` | keep the ones whose remainder after dividing by 2 is 0 (the even ones) |
| `→` roof with `*` on its shoulder, over `◦ × 2` | double each one |
| `→ sum` | add them up |

The answer is 2 × 2 + 4 × 2 = 12. It reads left to right and top to bottom, in the order you would say it.

## Three signs

- **`→` (flow)**: hands what is on the left to the right. It reads as "and then".
- **`◦` (hole)**: the place where what flows in goes. In the example above, each number goes there in turn.
- **Roof**: a right-angled line over an expression. The `*` on its shoulder means "do the steps under the roof to every item".

## One more: split in two, then join

```
5 -> ( _ * 2 | _ + 3 ) -> (+)
```

In the upper row `5` is doubled to 10, and in the lower row 3 is added to make 8. The two results are put together as one tuple and handed to `(+)`, so the answer is 18. Stacking vertically means "at the same time"; moving across means "time goes on".

## What to read next

- Why it looks like this: [background](../background.md) (Japanese only for now).
- Everything about how to write it: the [paper notation guide](01-paper-notation.md). It starts with a table of words.
- The puns in the names: [names](names.md).

The examples on this site are written in the typed form and appear as pictures in the paper form. In the typed form, the hole `◦` is `_` and `→` is `->`.
