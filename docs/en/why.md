# Following "why" inward

Sometimes a textbook proof does not settle it, and you only feel convinced once you go back and prove the formulas that proof used. A formula inside a formula, and another inside that: nesting.

In sara notation, a box you gave a name can always be opened. If there is another name inside, that one opens too. This page looks at five scenes in math where a "why?" opens.

## Flipping the inequality: multiplying by −1 turns the number line over

Solving −2x + 1 > 5 gives −2x > 4, and dividing by −2 flips the inequality: x < −2. "Dividing by a negative flips it" is a rule to memorize, but why?

Multiply 1 and 3 by −1.

```text
⟨1, 3⟩ → *[ ◦ × (−1) ] = ⟨−1, −3⟩

 −3  −1   0   1   3
   ↖__reflect at 0__↗
```

1 < 3 became −1 > −3. Multiplying by −1 reflects the number line itself about 0 (each number moves to the point symmetric about 0), so the order swaps. The inequality did not change direction; the number line was turned over.

> [!NOTE]
> One step further: a function that gets smaller as the input gets bigger (a decreasing function) reverses order. Multiplying by −1 is the simplest example.

## Completing the square: why −3 moves the graph to the right

y = 2(x − 3)² + 1 is the graph of y = 2x² moved 3 to the right and 1 up. The expression says −3, so why does it move right?

Written as a flow, you can see functions attached before and after 2x².

```text
g := ◦ → (◦²) → (◦ × 2)                y = 2x²

x → (◦ − 3) →   g   → (◦ + 1)          y = 2(x − 3)² + 1
    inner fn    g      outer fn
```

It is a **composition of functions**: one function before g and one after it.

- The inner function `(◦ − 3)`: 3 is taken at the entrance. To reach g's bottom (where it is 0), you have to bring 3 more. So x = 3 is the bottom, and the graph moves right.
- Make the inner function `(◦ × 2)` and the input is doubled, so half the x reaches the same place. The graph is halved sideways.
- The outer function `(◦ + 1)` just adds 1 to what comes out, so the graph moves straight up 1.

**The inner function acts in reverse; the outer function acts as written.** What the textbook asks you to memorize as "+3 in the x direction" becomes a reason: bring in advance what the entrance will take.

Completing the square rewrites an expression into this composed form.

```text
x² − 6x + 11 = (x − 3)² + 2
x → (◦ − 3) → (◦²) → (◦ + 2)          bottom at x = 3, height 2. Vertex (3, 2)
```

> [!NOTE]
> One step further: the inner function acts in reverse because moving a graph brings in the **inverse function**. And wrapping something between a function and its inverse appears in linear algebra as **diagonalization**, P⁻¹AP: put a hard matrix between P⁻¹ and P to turn it into a simple one. Completing the square is the smallest version.

## Why the correlation coefficient lies between −1 and 1

This is the heart of the page. From one "why", we open boxes three times.

```text
The correlation coefficient r always has −1 ≤ r ≤ 1    ← why?
├ r is the cos of the angle between two deviation arrows ← why cos?
│ └ the term −2bc cos A in the law of cosines
└ variance = mean of squares − square of the mean        ← why?
  └ expanding is a table of all pairs
```

Open them from the bottom box.

### Box 1: expanding is a table of all pairs

Expand (a + b)² and 2ab appears in the middle. Why twice? Make a table of every combination of the left (a + b) and the right (a + b).

```text
        a     b
  a    a²    ab
  b    ab    b²
```

Across the diagonal (a², b²) there are two ab cells. Hence 2ab. Making each pair once gives the table of **all pairs**. The 6 × 6 table of two dice is the same kind of table.

### Box 2: the variance formula

Take five scores 4, 6, 7, 8, 10. The mean is m = 7.

Go person by person, accumulating the count, the sum, and the sum of squares. Starting from an initial value, each step adds the next person to the previous result, the same shape as a recurrence aₙ₊₁ = aₙ + (next person). In sara notation this is written with the mark `↗`.

```text
⟨4, 6, 7, 8, 10⟩ → ↗[ one-by-one ]
                 ( 0 | 0 | 0 )               ← the initial value, written at the roof's lower left

one-by-one: when x arrives, add 1 to the count, x to the sum, x² to the sum of squares
```

| Arrived | Count | Sum | Sum of squares |
|---|---|---|---|
| (start) | 0 | 0 | 0 |
| 4 | 1 | 4 | 16 |
| 6 | 2 | 10 | 52 |
| 7 | 3 | 17 | 101 |
| 8 | 4 | 25 | 165 |
| 10 | 5 | 35 | 265 |

From the last row, 265 ÷ 5 − 7² = 53 − 49 = 4. This is exactly the mean of the squared deviations (the mean of 9, 1, 0, 1, 9 is 4). Not by chance.

Expand (x − m)² with Box 1's table.

```text
        x      −m
  x     x²     −mx
 −m    −mx     m²
```

Add up five people: the x² cells give q, the two −mx cells give −2m × (the sum s), and m² five times gives 5m². Since s = 5m, −2m × 5m = −10m². Together, q − 5m²; divide by 5 and get q/5 − m², that is, **mean of squares − square of the mean**.

The middle −2m·s and the five m² cancel down to just −m². The same way gives **covariance = mean of products − product of means**.

### Box 3: the term −2bc cos A in the law of cosines

In the law of cosines a² = b² + c² − 2bc cos A, look at the last term, −2bc cos A.

- If A is a right angle, cos A = 0 and the term is 0. That is the Pythagorean theorem.
- If A is acute, the term subtracts; if A is obtuse, it adds.

The Pythagorean theorem is the special case of the law of cosines where −2bc cos A is 0.

### Closing the boxes, back to the first "why"

Line up two subjects' scores as deviations and think of them as arrows. If three people scored (1, 1), (2, 3), (3, 2), the deviation arrows are (−1, 0, 1) and (−1, 1, 0).

```text
multiply and add     (−1)(−1) + 0·1 + 1·0 = 1      ← covariance × 3
each length          √2 and √2                      ← standard deviation × √3

r = 1 ÷ (√2 × √2) = 1/2 = cos 60°
```

The correlation coefficient was the cos of the angle between the two deviation arrows: the same cos as in the term −2bc cos A of the law of cosines. cos always lies between −1 and 1, so r does too.

> [!NOTE]
> One step further: "multiply and add" is the **inner product**. The term −2bc cos A and the correlation coefficient are two faces of the same formula that gets an angle from an inner product and lengths.

## On an interval without its endpoint, the minimum can go missing

Look for the minimum of y = x² on 0 < x ≤ 1. Write the interval as `(0, 1]` and make a table of values.

```text
⟨1, 0.1, 0.01, 0.001⟩ → *[ ( ◦ | ◦² ) ]
  = ⟨ (1 | 1), (0.1 | 0.01), (0.01 | 0.0001), (0.001 | 0.000001) ⟩
```

The closer x gets to 0, the smaller y gets. But the interval's left end is `(`; the endpoint 0 is not in it. However far you go, there is a smaller y. There is no minimum.

Make it the closed interval `[0, 1]` and 0 is in it, so the minimum is 0. The "closed" in the textbook's "a continuous function on a closed interval has a maximum and a minimum" means that both endpoints are included.

> [!NOTE]
> One step further: this leads to the **extreme value theorem** and to the **infimum**, which stands in for "the smallest".

## Binary: adding in one digit at a time

Convert binary 1101 to decimal. Take one digit at a time from the left, repeating "double the current value t and add the next digit d". One step of `↗` receives the next digit (d) in the upper row and the value so far (t) in the lower row.

```text
⟨1, 1, 0, 1⟩ → ↗[ (d | t) ↦ t × 2 + d ]
             0

0 → 1 → 3 → 6 → 13
```

It is the same kind of computation as the variance. If you have done some programming and wrote a program that "adds one at a time to a total", that had this same shape.

> [!NOTE]
> One step further: this way of computing is **Horner's method**, used to evaluate polynomials with few multiplications.

## Write so the boxes can be opened

Every box opened on this page had a name: `g`, `one-by-one`, variance, the term −2bc cos A. In sara notation you can give the formulas you used names and put them below the body, under a line (`where` in the standard form). You read the top, think "?", look below, and think "I see".

```text
variance := xs → *[ (◦ − m)² ] → mean
────
  m := xs → mean
```

Next: [Rules in the language of math](rules-as-math.md).
