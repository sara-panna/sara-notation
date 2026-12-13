# Appendix: LaTeX Sources for the Diagrams

LaTeX for typesetting the figures from paper. On this site, the examples in the paper notation guide appear as pictures drawn from their code. The figures here were written by hand separately, and some show a slightly older way of writing. The rules are in [01-paper-notation.md](01-paper-notation.md). Many renderers accept the source more easily if no full-width characters are put inside the formulas.

## Tuple and transpose

The figures for "Rules of the tuple" and "Transpose" in the paper notation guide. In the second, `a`, `b`, `c` stacked vertically become a list across by `⊤`.

```latex
x \longrightarrow \begin{pmatrix} \circ \longrightarrow f \\ \circ \longrightarrow g \end{pmatrix} \longrightarrow h
```

```latex
\begin{pmatrix} a \\ b \\ c \end{pmatrix} \xrightarrow{\;\top\;} \langle a, b, c \rangle
```

## Roofs

The figures for "Roofs and steps used as a whole". The `⟨⟩` at the lower left is the initial value of the fold.

```latex
xs \longrightarrow {}^{*}\begin{array}{@{}|@{\;}l@{}} \hline \circ /. \text{twoA} \end{array}
```

```latex
xs \longrightarrow {}_{\langle\rangle}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \updownarrow \longrightarrow (:) \end{array}
```

```latex
xss \longrightarrow {}^{*}\begin{array}{@{}|@{\;}l@{}} \hline \vphantom{\Big|} {}_{\langle\rangle}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \updownarrow \longrightarrow (:) \end{array} \end{array}
```

```latex
\text{reverse} := \circ \longrightarrow {}_{\langle\rangle}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \updownarrow \longrightarrow (:) \end{array}
```

## Condition guards

The quadratic formula from "Condition guards", in a slightly older form that makes the two roots through a tuple and transpose `⊤`.

```latex
\longrightarrow \begin{cases} (D <. 0.0)? & \longrightarrow \langle\rangle \\ (D =. 0.0)? & \longrightarrow \text{negB} \longrightarrow (\circ /. \text{twoA}) \longrightarrow \langle \circ \rangle \\ \text{else} & \longrightarrow \begin{pmatrix} \text{negB} \\ D \longrightarrow \sqrt{\phantom{x}} \end{pmatrix} \longrightarrow \begin{pmatrix} \circ \longrightarrow (+.) \\ \circ \longrightarrow (-.) \end{pmatrix} \longrightarrow \top \longrightarrow {}^{*}\begin{array}{@{}|@{\;}l@{}} \hline \circ /. \text{twoA} \end{array} \end{cases}
```

## The sensor's two-way split

The figure for "The sensor's two-way split".

```latex
\text{maximumBy?}\; k := \circ \longrightarrow (:)? \longrightarrow \left\{ \vphantom{\begin{array}{l} {}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \text{maxBy}\; k \end{array} \\ \text{inD} \end{array}} \right.^{T}_{F}\; \begin{array}{l} \circ \longrightarrow {}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \text{maxBy}\; k \end{array} \longrightarrow \text{inU} \\ \circ \longrightarrow \text{inD} \end{array}
```

```latex
xs \longrightarrow (:)? \longrightarrow \left\{ \vphantom{\begin{array}{l} {}_{\langle\rangle}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \updownarrow \longrightarrow (:) \end{array} \\ \langle\rangle \end{array}} \right.^{T(h \mid t)}_{F}\; \begin{array}{l} {}_{\langle\rangle}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \updownarrow \longrightarrow (:) \end{array} \\ \langle\rangle \end{array}
```

## Forks with three or more ways

The figure for "Forks with three or more ways".

```latex
\text{signal} \longrightarrow \begin{cases} \text{Red} \mapsto \text{``stop''} \\ \text{Yellow} \mapsto \text{``caution''} \\ \text{Green} \mapsto \text{``go''} \end{cases}
```

## Intervals and membership

The intervals and membership from "Intervals, membership, and annotation".

```latex
x \longrightarrow \in [0, 10)? \qquad x \longrightarrow \in (0, 10]? \qquad x \longrightarrow (\circ \bmod 2 = 0)?
```

## Multi-layer annotation

The ruby and the stacked layers from "Intervals, membership, and annotation". Of the four layers in the text, only three are drawn: letters, word forms, and use. The ZeroMark at the lower right is an idea for a form that is not decided yet.

```latex
\begin{array}{l|c|c} \text{Graph} & \overset{\text{tin}}{\text{Ten}} & \text{kara} \\ \hline \text{Morph} & \text{Noun} & \text{Case} \\ \text{Prag} & \text{Heaven} & \text{ZeroMark} \end{array}
```

## Sorting

`sortBy`, which sorts by measuring with `k`, written with `rec`. The `++` in the figure joins two lists (it is not used for strings; strings are joined with `concat`).

```latex
\text{rec}\;\text{sortBy}\; k := \circ \longrightarrow (:)? \longrightarrow \left\{ \vphantom{\begin{matrix} a \\ a \\ a \\ a \\ a \\ a \\ a \end{matrix}} \right.^{\mathsf{T}(p \mid rest)}_{\mathsf{F}} \begin{array}{l} \mathstrut \\ rest \longrightarrow \text{partition}\,((\circ \longrightarrow k) < (p \longrightarrow k))? \\ \longrightarrow \begin{pmatrix} \circ.\text{kept} \longrightarrow \text{sortBy}\; k \\ \langle p \rangle \\ \circ.\text{dropped} \longrightarrow \text{sortBy}\; k \end{pmatrix} \\ \longrightarrow (\text{\textcircled{1}} \mathbin{\text{++}} \text{\textcircled{2}} \mathbin{\text{++}} \text{\textcircled{3}}) \\[6pt] \langle\rangle \end{array}
```
