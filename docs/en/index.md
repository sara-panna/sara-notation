# sara notation

[日本語](../index.md) · [README](https://github.com/sara-panna/sara-notation#readme)

sara notation is a notation for writing by hand. It aims at a form that reads as math, so that you can go back into the formulas a formula uses, nested as they are, and see "why?" for yourself. Once you are used to it, you may change the marks and names into your own words.

Anyone who likes math or is curious about it can use it, at any age. You do not have to give up the way you usually write math. sara notation does not replace the textbook's notation; you keep it beside it when you want to see, with your own hand, why something is true.

## One problem

Put x = 7 into (x − 5)² + 3. On the left is the textbook; on the right is sara notation.

| Textbook | sara notation |
|---|---|
| (7 − 5)² + 3 = 2² + 3 = 4 + 3 = 7 | 7 → (−5) → (²) → (+3) |

You put the value on the left and flow it to the right with the arrow `→`, read "then": "take 7, then subtract 5, then square, then add 3". What is in the brackets is what you do.

On paper, you can write the current value under each step.

```text
7 → (−5) → (²) → (+3)
       2      4      7
```

7 went in and 7 came out. Because 2 and 4 are visible on the way, you can ask: "by chance? Is there another number that comes back?" Flow 4: 4 → −1 → 1 → 4. It comes back too.

To find all of them, solve (x − 5)² + 3 = x: x² − 11x + 28 = 0, so (x − 4)(x − 7) = 0 and x = 4 or 7. It is quadratic, so there are at most two.

> [!NOTE]
> One step further: a number that does not change when you flow it is a **fixed point**. "At most n of them for degree n" can be proved properly.

In the textbook's form, the number and the formula are mixed into one expression, and the values on the way disappear as you calculate. In sara notation, the path of the value stays on the paper. With the path still there, you can later step back through "why does it go this way here" ([Following "why" inward](why.md)).

## Your own words are fine

For example, one of the readers playing a role (a high-school student) wrote the two-way "yes / no" as **pi / bu**, the sound of a ticket gate letting you through or stopping you. It is not an official rule; it is how that reader changed their own notes. The mark is only put into your own words, and the meaning does not shift.

This site calls such a change a **dialect**. The `(−5)` above is in fact the same reader's dialect too (the standard form comes on the next page). See [Your own words](dialect.md).

## Pages

<!-- nav: the headings and tables between these marks become the site's table of contents. Their order is the order of the contents and of "Next" -->

### Start here

Each page brings in one new thing. You can read them from the top.

| Page | What is in it |
|---|---|
| [Tables and flows](first-look.md) | the hole `◦`, a table of values, splitting in two, a hole vs. a name |
| [Ask and split](sensor.md) | not "yes / no", but the asked value itself goes down a path |
| [Following "why" inward](why.md) | the flipped inequality, completing the square, the variance formula, the correlation coefficient |
| [Rules in the language of math](rules-as-math.md) | reading the notation's rules as case analysis in math |
| [Your own words](dialect.md) | how dialects are made, with examples |
| [The same paper runs on a machine](runs.md) | typing what you wrote on paper, and running it |

### Look things up

Pages to open when you want to check how to write something.

| Page | What is in it |
|---|---|
| [Paper notation guide](01-paper-notation.md) | how to write everything; use it as a dictionary |
| [Appendix: LaTeX diagrams](01a-latex-diagrams.md) | sources of the figures in the guide |

### Thinking and history

Pages for when you want to know why it took this shape.

| Page | What is in it |
|---|---|
| [Design philosophy](00-design-philosophy.md) | a short summary of why it looks like this |
| [Names](names.md) | sara panna cotta, さらに C, 愛さら |
| [History](history.md) | what was chosen, what was set aside |

<!-- /nav -->

> [!NOTE]
> Japanese only for now: [readings of the marks](../readings.md), [background](../background.md), and [patterns](../patterns.md).

## About this repository

This repository collects how to write sara notation on paper and the thinking behind it. The language you type and run is **sara** (formerly PN, Pipe Notation). Its specification and tools are in [sara-lang](https://github.com/sara-panna/sara-lang). The specification is the source of truth for the rules; this site introduces those rules to people who write by hand.
