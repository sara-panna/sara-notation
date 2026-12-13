# Rules in the language of math

What you write in sara notation also runs on a machine when you type it ([The same paper runs on a machine](runs.md)). So there are rules that keep the machine from misreading.

Many of them are not only for the machine. They are what you already watch for when you split a math problem into cases. This page explains the rules in the language of math.

## Rules that help math too

### The cases of a branch do not overlap

A branch with three or more cases lists them inside `{ }`.

```text
x → { (◦ < 0)?  → "negative"
      (◦ = 0)?  → "zero"
      else      → "positive" }
```

Cases must not overlap. Put `(◦ ≤ 0)?` and `(◦ ≥ 0)?` side by side and 0 fits both; a machine stops when a value fits two cases at once. In math this is **cases without overlap**, the same care you take over which side 0 goes on when you split |x| into "x < 0" and "x ≥ 0".

### The last case, else, catches everyone left

The last case of a branch can catch "everyone who fit none of the cases above". It is written `else`. In math this is **cases without gaps**: with `else`, nobody is left without a place to go. A branch has at most one `else`, and it comes last.

### Values are never dropped silently

You cannot quietly erase a value mid-flow. Those who went down a sensor's lower path are still in the other half after `partition`. In math this is **not erasing the counterexample**: the counterexample −2 to "if x² = 4 then x = 2" was among those set aside ([Ask and split](sensor.md)).

### One job per bracket

| Bracket | Job |
|---|---|
| `( )` | bundle: stack and flow at the same time |
| `{ }` | branch: send the value down exactly one path |
| `[ ]` | box: keep steps for later (a roof on paper) |
| `⟨ ⟩` | list: values of one kind side by side |

In math, `( )` does many jobs: "compute this first", coordinates, function arguments, open intervals. In sara notation you can tell what a bracket is by looking at it. In the ten-week notes, the younger sister had used `( )` for the inside of a stamp too, could not read it back, decided "`( )` is only for bundles", and arrived at this rule herself.

### Notes go below, on one sheet

Names used in an expression can be written below the body, under a thin line (`where` in the standard form).

```text
variance := xs → *[ (◦ − m)² ] → mean
────
  m := xs → mean
```

- There is one sheet below the line; it does not nest.
- The lines below do not use each other; each is built from the body's input and outer definitions only.

In math this is **writing lemmas apart from the main proof**. The body alone tells what is going on; when you wonder why, look below the line.

### := and =

`:=` is "define", `=` is "equals". In math `=` can do both, so "let x = 3" and "x turns out to be 3" look the same. sara notation keeps which one the writer meant.

## Rules that are heavy by hand, and ways out on paper

Some rules are heavy when you write by hand. Paper is your own notebook, so you may drop or rename things as long as the meaning stays. Go back to the standard form only when you hand it to a machine.

| Rule | Heavy part | A way out on paper |
|---|---|---|
| Write the hole `◦` every time | `(◦ × 3)` is long | drop the hole at the left end: `(×3)` |
| English names (`partition`, `keep`, `else`, `rec`) | it looks like another school subject | read them in your own language; write them in it on paper |
| The sensor's `?` | clashes with "?" for "I don't know" in your notes | use a mark of your own on paper; keep `?` for questions |
| Negative numbers | the typed form has no `−2`; you write `0 - 2` | write −2 on paper; this rule is only for the typed form |

How to change things carefully is on the next page, [Your own words](dialect.md).

> [!NOTE]
> The source of truth for the rules is the [sara-lang specification](https://github.com/sara-panna/sara-lang/blob/main/docs/en/language-spec.md). This page introduces the rules that matter to people writing by hand, in the language of math.
