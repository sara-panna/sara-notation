# sara notation: docs

[日本語](../index.md) · [README](https://github.com/sara-panna/sara-notation#readme)

sara notation is a way to write the steps of a calculation with a pen on paper. You put the value on the left and flow it to the right with arrows. Paper is the original.

```
x -> ( _ -> f | _ -> g ) -> h
```

Split `x` in two, pass the upper one through `f` and the lower one through `g`, then join them and hand them to `h`.

## Where to start

- To read one example first: [A first look](first-look.md).
- To know everything about how to write it: the [paper notation guide](01-paper-notation.md).

## Pages

| | Read this for |
|---|---|
| [A first look](first-look.md) | one small example, read in its paper form |
| [Paper notation guide](01-paper-notation.md) | how to write it by hand |
| [Names](names.md) | sara panna cotta, さらに C, 愛さら |
| [Design philosophy](00-design-philosophy.md) | a short summary of why it looks like this |
| [History](history.md) | what was chosen, what was set aside |
| [Appendix: LaTeX diagrams](01a-latex-diagrams.md) | sources of the figures in the guide |

> [!NOTE]
> Japanese only for now: [background](../background.md) and [patterns](../patterns.md).

## About this repository

This repository collects how to write sara notation on paper and the thinking behind it. The language written in this notation is **sara** (formerly PN, Pipe Notation). The language specification, requirements, and tooling notes are in [sara-lang](https://github.com/sara-panna/sara-lang).
