# sara notation

A notation for writing programs as a flow, left to right, by hand on paper.
The language you write in it is called **sara**. (In Japanese: さらさら記法.)

```
<1, 2, 3> -> rev <>        (* = <3, 2, 1> *)

rec rev acc := _ -> (:)? -> {
  Up(h | t) |-> t -> rev ((h | acc) -> (:)) ;
  Down      |-> acc
};
```

Data flows with `->`. The function name comes first and what it does is on the right.
No null, no implicit conversions, and numbers are 1-based.

## Where things are

| Repository | What it holds |
|---|---|
| **sara-notation** (this one) | The notation: design thoughts, the paper notation, requirements |
| [sara-lang](https://github.com/sara-panna/sara-lang) | The language specification: syntax, types, runtime |
| [cotta](https://github.com/sara-panna/cotta) | Tools: interpreter `isara`, compiler `sara2c`, typesetter `sara2typst` |

## Status

Early and experimental. What runs today:

- `isara`: an interpreter and REPL (OCaml).
- `sara2c`: turns sara into C23. This is one output target for now; others (Rust, Go, ...) are being considered, not built.
- `sara2typst`: typesets sara as the 2-D paper notation.

There is no type checker yet. See the [cotta README](https://github.com/sara-panna/cotta) to build and run.

## Documentation

- English: [docs/en/index.md](docs/en/index.md) (design philosophy, paper notation, requirements, history, names)
- Japanese (the originals): [docs/index.md](docs/index.md), including the pattern language and notes not yet translated

Both are set up for GitHub Pages; not published yet.

## Names

sara panna cotta: *sara* (Pali: arrow, sound; Japanese: 皿 dish, 更 more), *panna* (Pali: wisdom, leaf → paper), *cotta* (Italian: cooked).
A cooked cream dish (the compiler) for an arrow on paper (the language). More in [docs/en/names.md](docs/en/names.md).

Made w/ sarang ♥
