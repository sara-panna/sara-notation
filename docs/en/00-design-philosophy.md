# Design Philosophy

A short page on why sara notation has the shape it has. The starting point is to smooth out the places where eyes and thinking snag, using small pieces of mathematics and wording. Words such as hole `◦` and roof are explained in [the paper notation guide](01-paper-notation.md#words-on-this-page).

```mermaid
flowchart LR
  A["Small pieces of math"] --> S(("sara notation"))
  B["Lessons from several languages"] --> S
  C["Cultures of language and typesetting"] --> S
```

## Flow and arrows

| Idea | What it means |
|---|---|
| **Flow left to right** | Do not wrap a value in a function (`f(x)`); put the value on the left and flow it into the function with an arrow (`x → f`). Write in the order you draw arrows on a blackboard |
| **Seats without names** | No temporary names. A hole `◦` takes the flow from before |
| **Not just yes or no** | Not just `true` / `false`. A question `?` carries the value along |
| **Split in two first** | Avoid `filter`, which reads both ways. Use `keep` (choose what stays) and `drop` (choose what goes). Both are built by splitting in two with `partition` and taking one side |

## Symbols

| Idea | What it means |
|---|---|
| `()` | "Nothing" is not left vague. "There is a nothing" is one value, `()` ([pattern 4](../patterns.md), Japanese) |
| An interval is one container | Not two comparisons `0 <= x < 10` but one question `x ∈ [0, 10)` |
| 1-based | Positions in a list count from 1. `.start` and `.end` treat both ends alike |
| `=` means equal, only | Definition is `:=`. No `+` for joining strings. Remainder is `mod` |
| Four brackets | One job each. `()` side by side, `{}` branch to one, `[]` box, `⟨⟩` list |

## From language and typesetting

- Japanese, written without spaces between words, and the marks of old scripts are not treated as exceptions.
- As in mathematical typesetting, shapes themselves (stacking, splitting into cases, a roof) show how things are put together.

## Where everyday words and code part ways

- "Bring apples **and** oranges" means gathering both. But in many programming notations, writing "apple and also orange" asks for fruit that is both at once, so you get nothing.
- "Coffee **or** tea" means choosing one of the two. A program's "or" also allows both, so it is a little different.
- People read `0 <= x < 10` in one go as "between 0 and 10". Asking about an interval as one container (the table above) comes from this.

## What was left out

- Changing a value's type on its own, or treating values as vaguely true or false (truthy / falsy)
- Giving one symbol two jobs (`++` for both strings and lists, both `=` and `==`)

Which mathematics and languages it borrowed from, and the implementation principles, are in sara-lang's [technical inspirations](https://github.com/sara-panna/sara-lang/blob/main/docs/en/inspirations.md).
