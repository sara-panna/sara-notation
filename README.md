# sara notation

![docs](https://img.shields.io/badge/docs-EN%20%7C%20JA-blue)

> **A notation for thinking and writing programs by hand, on paper.**
> The paper is the original. (さらさら記法)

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
| `①` `②` | `.1` `.2` | components of a bundle |
| `⟨ ⟩` | `< >` | list |
| 𝕋 / 𝔽 | `Up` / `Down` | the two rails of a branch |
| `↗┌──` | `/[ ... ]` | fold (a roof drawn over the steps) |
| `↕` | `上下` | swap the two rails |

## Ideas

| Idea | In practice |
|---|---|
| Left to right | write in the order you would draw the arrows |
| No temporary names | a hole takes the flow instead of a variable |
| One job per bracket | `( )` bundle, `{ }` branch, `[ ]` box, `< >` list |
| Paper first | the text is a projection of the paper, not the other way round |

## Docs

| | English | 日本語 |
|---|---|---|
| Index | [docs/en](docs/en/index.md) | [docs](docs/index.md) |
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
