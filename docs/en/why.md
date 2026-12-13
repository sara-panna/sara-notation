# Following "why" inward

Sometimes a textbook proof does not settle it, and you only feel convinced once you go back and prove the formulas that proof used. A formula inside a formula, and another inside that: nesting.

In sara notation, a box you gave a name can always be opened. If there is another name inside, that one opens too. This page looks at five scenes from first-year high school math where a "why?" opened.

## The alligator flips: multiplying by −1 turns the number line over

Solving −2x + 1 > 5 gives −2x > 4, and dividing by −2 flips the inequality: x < −2. "Dividing by a negative flips it" is a rule to memorize, but why?

Multiply 1 and 3 by −1.

```text
⟨1, 3⟩ → *[ ◦ × (−1) ] = ⟨−1, −3⟩

 −3  −1   0   1   3
   ↖_____mirror_____↗
```

1 < 3 became −1 > −3. Multiplying by −1 turns the number line itself over in a mirror placed at 0, so the order swaps. The inequality did not change direction; the number line was turned over.

> [!NOTE]
> A window to university: a function that gets smaller as the input gets bigger (a decreasing function) reverses order. Multiplying by −1 is the simplest example.

## Completing the square: the front slice of bread is contrary

y = 2(x − 3)² + 1 is the graph of y = 2x² moved 3 to the right and 1 up. The expression says −3, so why does it move right?

Written as a flow, you can see 2x² squeezed from front and back.

```text
g := ◦ → (◦²) → (◦ × 2)                y = 2x²

x → (◦ − 3) →   g   → (◦ + 1)          y = 2(x − 3)² + 1
    front bread filling  back bread
```

In the ten-week notes, the ninth-grader called this shape a **sandwich**.

- Front bread `(◦ − 3)`: 3 is taken at the entrance. To reach g's bottom (where it is 0), you have to bring 3 more. So x = 3 is the bottom, and the graph moves right.
- Make the front bread `(◦ × 2)` and the input is doubled, so half the x reaches the same place. The graph is halved sideways.
- Back bread `(◦ + 1)` just adds 1 to what comes out, so it honestly moves up 1.

**The front bread is contrary; the back bread is honest.** What the textbook asks you to memorize as "+3 in the x direction" becomes a reason: bring in advance what the entrance will take.

Completing the square turns an expression that is not yet sandwich-shaped into a sandwich.

```text
x² − 6x + 11 = (x − 3)² + 2
x → (◦ − 3) → (◦²) → (◦ + 2)          bottom at x = 3, height 2. Vertex (3, 2)
```

> [!NOTE]
> A window to university: the real name of the front bread's contrariness is the **inverse function**. And the bread–filling–bread shape (the front bread the inverse of the back bread) appears in first-year linear algebra as **diagonalization**, P⁻¹AP: sandwich a hard matrix between bread to turn it into a simple filling. Completing the square is the smallest version.

## Why the correlation coefficient lies between −1 and 1

This is the heart of the page. From one "why", we open boxes three times.

```text
The correlation coefficient r always has −1 ≤ r ≤ 1    ← why?
├ r is the cos of the angle between two deviation arrows ← why cos?
│ └ the "extra" term −2bc cos A in the law of cosines
└ variance = mean of squares − square of the mean        ← why?
  └ expanding is a table of every pairing
```

Open them from the bottom box.

### Box 1: expanding is a table of every pairing

Expand (a + b)² and 2ab appears in the middle. Why twice? Make a table of every combination of the left (a + b) and the right (a + b).

```text
        a     b
  a    a²    ab
  b    ab    b²
```

Across the diagonal (a², b²) there are two ab cells. Hence 2ab. Making every pair once is called **every pairing**. The 6 × 6 table of two dice from middle school is the same table.

### Box 2: the variance formula

Take five scores 4, 6, 7, 8, 10. The mean is m = 7.

Go person by person, accumulating the count, the sum, and the sum of squares. It rolls them in one at a time from the end into one thing, so the ten-week notes called it a **snowball** (the mark is `↗`, read "roll").

```text
⟨4, 6, 7, 8, 10⟩ → ↗[ one-by-one ]
                 ( 0 | 0 | 0 )               ← the starting value (the core), written at the roof's lower left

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

### Box 3: the "extra" in the law of cosines

In the law of cosines a² = b² + c² − 2bc cos A, call the last term −2bc cos A the "extra".

- If A is a right angle, cos A = 0 and the extra is 0. That is the Pythagorean theorem.
- For a sharp angle the extra subtracts; for a blunt angle it adds.

The Pythagorean theorem is the special case of the law of cosines where the extra is 0.

### Closing the boxes, back to the first "why"

Line up two subjects' scores as deviations and think of them as arrows. If three people scored (1, 1), (2, 3), (3, 2), the deviation arrows are (−1, 0, 1) and (−1, 1, 0).

```text
multiply and add     (−1)(−1) + 0·1 + 1·0 = 1      ← covariance × 3
each length          √2 and √2                      ← standard deviation × √3

r = 1 ÷ (√2 × √2) = 1/2 = cos 60°
```

The correlation coefficient was the cos of the angle between the two deviation arrows: the same cos as in the law of cosines' extra. cos always lies between −1 and 1, so r does too.

> [!NOTE]
> A window to university: "multiply and add" is the **inner product**. The extra −2bc cos A and the correlation coefficient are two faces of the same formula that gets an angle from an inner product and lengths.

## When the container is open, the minimum goes missing

Look for the minimum of y = x² on 0 < x ≤ 1. Write the interval as the container `(0, 1]` and make a table of values.

```text
⟨1, 0.1, 0.01, 0.001⟩ → *[ ( ◦ | ◦² ) ]
  = ⟨ (1 | 1), (0.1 | 0.01), (0.01 | 0.0001), (0.001 | 0.000001) ⟩
```

The closer x gets to 0, the smaller y gets. But the container's left edge is `(`; 0 is not inside. However far you go, there is a smaller y. There is no minimum.

Make the container `[0, 1]` and 0 is inside, so the minimum is 0. The "closed" in the textbook's "a closed interval has a maximum and a minimum" is about this edge.

> [!NOTE]
> A window to university: this leads to the **extreme value theorem** and to the **infimum**, which stands in for "the smallest".

## Binary: rolling the snowball

Convert binary 1101 to decimal. Roll in one digit at a time from the left, repeating "double the current value t and add the next digit d". One step of the snowball receives the one arriving (d) in the upper row and the accumulated value (t) in the lower row.

```text
⟨1, 1, 0, 1⟩ → ↗[ (d | t) ↦ t × 2 + d ]
             0

0 → 1 → 3 → 6 → 13
```

It is the same snowball as the variance. If you learned programming in middle school and wrote a program that "adds one at a time to a total", that was this snowball too.

> [!NOTE]
> A window to university: this way of computing is **Horner's method**, used to evaluate polynomials with few multiplications.

## Write so the boxes can be opened

Every box opened on this page had a name: `g`, `one-by-one`, variance, the law of cosines' extra. In sara notation you can give the formulas you used names and put them below the body, under a line (`where` in the standard form). You read the top, think "?", look below, and think "I see".

```text
variance := xs → *[ (◦ − m)² ] → mean
────
  m := xs → mean
```

Next: [Rules in the language of math](rules-as-math.md).
