# Ask and split

Ask "is this number even?" and you usually get back "yes" or "no". In sara notation, what goes down one of two paths is not a slip of paper with the answer, but **the asked value itself**. This is the strongest part of the notation.

## The sensor ?

A name or bracket ending in `?` is a **sensor**. A sensor looks at a value and sends it to the upper path or the lower path.

```text
number → { a fraction? ┬ 𝕋 ↦ the rational path
                       └ 𝔽 ↦ the irrational path }
```

The upper path is 𝕋 (yes), the lower path is 𝔽 (no). On paper you write a double-struck 𝕋 and 𝔽 at the upper and lower right of `{`. Right of `↦` (receive) is what happens to whoever came down that path.

0.333…, √9, −2 and 3/7 go up; √5 and π go down. What travels is 0.333… or π themselves, not a yes/no slip. So you can use the π on the lower path in the next calculation as it is.

> [!TIP]
> 𝕋 / 𝔽 are easy to put into your own words; "pi / bu" on the first page is exactly this. Some people want to keep `?` for "I don't know" in their notes, so you may use another mark there.

## Absolute value

|x| is "the distance from 0". Ask "negative?": on the upper path flip the sign, on the lower path leave it.

```text
abs := ◦ → (◦ < 0)? → { 𝕋 ↦ (0 − ◦)
                        𝔽 ↦ ◦ }

−5 → abs = 5
3 − π → abs = π − 3
```

Keep π − 3 as π − 3. The moment you write 0.14…, it becomes a little untrue.

## An interval is one container

Instead of comparing twice, "1 < x < 5?", ask with the interval as one container.

```text
x → ∈ (1, 5)?        ( ) leaves the edge out, [ ] keeps it in
```

Whoever goes down the lower path is outside the container, and the edge brackets flip.

```text
x → ∈ (−4, 2)? → { 𝕋 ↦ −4 < x < 2
                   𝔽 ↦ x ≤ −4 or 2 ≤ x }
```

That is the **complement**. You do not need to think about "outside" separately: ask with one container and look at the lower path.

## Keep, drop, split in two

Put a sensor on everyone in a list, and everyone goes either up or down.

| Form | Reads | Does |
|---|---|---|
| `xs → partition (condition)?` | split | a bundle ( those who went up \| those who went down ) |
| `xs → keep (condition)?` | keep | only those who went up |
| `xs → drop (condition)?` | drop | only those who went down |

`keep` and `drop` are `partition` followed by taking one side. Those who went down did not vanish; they are in the other half of the bundle.

## The counterexample stands on the lower path

Is "if x² = 4 then x = 2" true?

```text
⟨−3, −2, −1, 0, 1, 2, 3⟩ → keep (◦² = 4)? → partition (◦ = 2)?
  = ( ⟨2⟩ | ⟨−2⟩ )
             ↑ counterexample
```

Keep those with x² = 4, split by "x = 2?", and −2 remains in the lower half. That is the counterexample. With a notation that only returns yes / no, you learn that some "no" existed, but who said no is gone. In sara notation, the counterexample stands on the lower path.

"x² ≥ 0 for all x" is the same as "nobody is left by `drop (◦² ≥ 0)?`". Negate it: "somebody is left", that is, "x² < 0 for some x". "All" and "some" trading places under negation shows up as a shape when you look at the lower path.

> [!NOTE]
> A window to university: a function that returns 1 / 0 for "in the set / not in the set" is a **characteristic function**. A sensor is close to it, but it carries the value itself instead of 1 / 0, so "who" survives. Conditional probability ("given that …") is the same shape: ask again, only on the upper path.

Next: [Following "why" inward](why.md).
