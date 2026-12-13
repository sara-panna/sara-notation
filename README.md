# sara notation

![docs](https://img.shields.io/badge/docs-EN%20%7C%20JA-blue)

> **A notation for writing math and programs by hand, on paper.**
> Written by hand, read as math: follow "why" back through the formulas a formula uses. (さらさら記法)

To run sara, compile it, or convert it to Typst, start at **[sara-lang](https://github.com/sara-panna/sara-lang)**.

```mermaid
flowchart LR
  P["paper<br/>(the original)"] --> T["one-dimensional text<br/>.sara"]
  T --> R["run, compile, convert<br/>see sara-lang"]
  T -.-> Y["render as paper notation<br/>via Typst"]
```

## Paper and text

Every mark on paper has a one-dimensional spelling.

| Paper | Text | Meaning |
|---|---|---|
| `→` | `->` | data flows left to right |
| `↦` | `\|->` | receive a pattern |
| `◦` | `_` | hole: takes what flows in |
| `①` `②` | `_.1` `_.2` | components of a bundle |
| `⟨ ⟩` | `< >` | list |
| 𝕋 / 𝔽 | `Up` / `Down` | the two rails of a branch |
| `*┌──` | `map` | apply to each item (a roof drawn over the steps) |
| `↗┌──` | `fold_left` | left fold, with its initial value at the roof's lower left |
| `↕` | `上下` | swap the two rails |

## Ideas

| Idea | In practice |
|---|---|
| Left to right | write in the order you would draw the arrows |
| No temporary names | a hole takes the flow instead of a variable |
| One job per bracket | `( )` bundle, `{ }` branch, `[ ]` box, `< >` list |
| Paper first | the text is a projection of the paper, not the other way round |
| Your own words | in your own notes you may rename marks; go back to the standard form for others and for the machine |

## Docs

| | English | 日本語 |
|---|---|---|
| Index | [docs/en](docs/en/index.md) | [docs](docs/index.md) |
| Tables and flows | [first-look](docs/en/first-look.md) | [first-look](docs/first-look.md) |
| Ask and split | [sensor](docs/en/sensor.md) | [sensor](docs/sensor.md) |
| Following "why" inward | [why](docs/en/why.md) | [why](docs/why.md) |
| Rules in the language of math | [rules-as-math](docs/en/rules-as-math.md) | [rules-as-math](docs/rules-as-math.md) |
| Your own words | [dialect](docs/en/dialect.md) | [dialect](docs/dialect.md) |
| The same paper runs on a machine | [runs](docs/en/runs.md) | [runs](docs/runs.md) |
| Reading the symbols | | [readings](docs/readings.md) |
| Paper notation | [01](docs/en/01-paper-notation.md) | [01](docs/01-paper-notation.md) |
| Design philosophy | [00](docs/en/00-design-philosophy.md) | [00](docs/00-design-philosophy.md) |
| History | [history](docs/en/history.md) | [history](docs/history.md) |

Both are ready for GitHub Pages (not published yet).

<details>
<summary>Why the name?</summary>

| | |
|---|---|
| **sara** | Pali: arrow, sound. Japanese: 皿 dish, 更 more |
| **panna** | Pali: wisdom, leaf → paper |
| **cotta** | Italian: cooked |

A cooked cream dish (the compiler) for an arrow on paper (the language).
More in [names](docs/en/names.md).

</details>

*Made w/ sarang ♥*
