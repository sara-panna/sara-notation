# sara notation

![status](https://img.shields.io/badge/status-experimental-orange) ![docs](https://img.shields.io/badge/docs-EN%20%7C%20JA-blue)

> **Write programs as a flow, left to right, by hand on paper.**
> The language written in this notation is **sara**. (さらさら記法)

```
<1, 2, 3> -> rev <>        (* = <3, 2, 1> *)

rec rev acc := _ -> (:)? -> {
  Up(h | t) |-> t -> rev ((h | acc) -> (:)) ;
  Down      |-> acc
};
```

## ✨ At a glance

| | Idea | Looks like |
|---|---|---|
| ➡️ | Data flows left to right | `x -> f -> g` |
| 🕳️ | A hole takes what flows in | `(_ - 1)` |
| 🛤️ | No null: a result carries its failure on a second rail | `A +| E` |
| 1️⃣ | 1-based, with `.start` and `.end` | `xs -> at? (.start + 1)` |
| 🔤 | Strict UTF-8, no implicit conversion | `f"D = {d -> show}"` |

## 🗺️ The repositories

```mermaid
flowchart LR
  N["📝 sara-notation<br/>the notation"] --> L["📐 sara-lang<br/>the spec"]
  L --> C["🍮 cotta<br/>the tools"]
  S["📚 saralib-std<br/>libraries in sara"] --> C
  C --> A["isara<br/>interpreter"]
  C --> B["sara2c"] --> D["C23"]
  C --> E["sara2typst"] --> F["Typst / PDF"]
  C -.-> G["sara2rust, sara2go<br/>(considering)"]
```

| Repository | Holds |
|---|---|
| **sara-notation** (here) | design thoughts, paper notation, requirements |
| [sara-lang](https://github.com/sara-panna/sara-lang) | the language specification |
| [cotta](https://github.com/sara-panna/cotta) | interpreter, compilers, typesetter |
| [saralib-std](https://github.com/sara-panna/saralib-std) | libraries written in sara |

## 🚦 Status

| | What | |
|---|---|---|
| ✅ | `isara` interpreter and REPL | runs today |
| ✅ | `sara2c` (sara → C23) | runs today |
| ✅ | `sara2typst` (sara → paper notation) | runs today |
| 🚧 | Type checker | not yet; signatures are read, not checked |
| 💭 | `sara2rust`, `sara2go`, ... | being considered |

> [!NOTE]
> Early and experimental. C23 is the first output target, not the only one planned.

## 📖 Docs

| | English | 日本語 |
|---|---|---|
| Index | [docs/en](docs/en/index.md) | [docs](docs/index.md) |
| Paper notation | [01](docs/en/01-paper-notation.md) | [01](docs/01-paper-notation.md) |
| Design philosophy | [00](docs/en/00-design-philosophy.md) | [00](docs/00-design-philosophy.md) |

Both are ready for GitHub Pages (not published yet).

<details>
<summary>🍮 Why the name?</summary>

| | |
|---|---|
| **sara** | Pali: arrow, sound. Japanese: 皿 dish, 更 more |
| **panna** | Pali: wisdom, leaf → paper |
| **cotta** | Italian: cooked |

A cooked cream dish (the compiler) for an arrow on paper (the language).
More in [names](docs/en/names.md).

</details>

*Made w/ sarang ♥*
