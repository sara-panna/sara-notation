# 付録: LaTeX 図式のソース

紙面の図を清書するための LaTeX です。このサイトでは、紙面記述ガイドの例はコードから描いた絵で出ます。このページの図はそれとは別に手で書いたもので、少し前の書き方のものもあります。本文の規則は [01-paper-notation.md](01-paper-notation.md) にあります。数式の中に全角文字を入れないと、多くのレンダラーで通りやすくなります。

## 組と転置

紙面記述ガイドの「組の規則」と「転置」の図です。下の図では、縦に積んだ `a`、`b`、`c` が `⊤` で横のリストになります。

```latex
x \longrightarrow \begin{pmatrix} \circ \longrightarrow f \\ \circ \longrightarrow g \end{pmatrix} \longrightarrow h
```

```latex
\begin{pmatrix} a \\ b \\ c \end{pmatrix} \xrightarrow{\;\top\;} \langle a, b, c \rangle
```

## 屋根

「屋根と、まとめて使う手順」の図です。左下の `⟨⟩` が畳み込みの初期値です。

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

## 条件ガード

「条件ガード」の解の公式です。2つの解を、組と転置 `⊤` を通して作る、少し前の書き方です。

```latex
\longrightarrow \begin{cases} (D <. 0.0)? & \longrightarrow \langle\rangle \\ (D =. 0.0)? & \longrightarrow \text{negB} \longrightarrow (\circ /. \text{twoA}) \longrightarrow \langle \circ \rangle \\ \text{else} & \longrightarrow \begin{pmatrix} \text{negB} \\ D \longrightarrow \sqrt{\phantom{x}} \end{pmatrix} \longrightarrow \begin{pmatrix} \circ \longrightarrow (+.) \\ \circ \longrightarrow (-.) \end{pmatrix} \longrightarrow \top \longrightarrow {}^{*}\begin{array}{@{}|@{\;}l@{}} \hline \circ /. \text{twoA} \end{array} \end{cases}
```

## センサーの2択

「センサーの2択」の図です。

```latex
\text{maximumBy?}\; k := \circ \longrightarrow (:)? \longrightarrow \left\{ \vphantom{\begin{array}{l} {}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \text{maxBy}\; k \end{array} \\ \text{inD} \end{array}} \right.^{T}_{F}\; \begin{array}{l} \circ \longrightarrow {}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \text{maxBy}\; k \end{array} \longrightarrow \text{inU} \\ \circ \longrightarrow \text{inD} \end{array}
```

```latex
xs \longrightarrow (:)? \longrightarrow \left\{ \vphantom{\begin{array}{l} {}_{\langle\rangle}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \updownarrow \longrightarrow (:) \end{array} \\ \langle\rangle \end{array}} \right.^{T(h \mid t)}_{F}\; \begin{array}{l} {}_{\langle\rangle}^{\nearrow}\begin{array}{@{}|@{\;}l@{}} \hline \updownarrow \longrightarrow (:) \end{array} \\ \langle\rangle \end{array}
```

## 3択以上の分かれ道

「3択以上の分かれ道」の図です。

```latex
\text{ann} \longrightarrow \begin{cases} \text{Value}(\text{Plain}(s)) \mapsto s \\ \text{Value}(\text{Annotated}(\text{base}: b \mid \text{kind}: .\text{Ruby})) \mapsto b \\ \text{ZeroMark} \mapsto \text{``無標''} \\ \text{Missing} \mapsto \text{``欠損''} \\ \text{Unannotated} \mapsto \text{``未注釈''} \end{cases}
```

## 区間と所属

「区間、所属、注釈」の区間と所属の図です。

```latex
x \longrightarrow \in [0, 10)? \qquad x \longrightarrow \in (0, 10]? \qquad x \longrightarrow (\circ \bmod 2 = 0)?
```

## 多層注釈

「区間、所属、注釈」のルビと、下に重ねる層の図です。

```latex
\begin{array}{l|c|c} \text{Graph} & \overset{\text{tin}}{\text{Ten}} & \text{kara} \\ \hline \text{Morph} & \text{Noun} & \text{Case} \\ \text{Prag} & \text{Heaven} & \text{ZeroMark} \end{array}
```

## 並べ替え

`k` で測って並べ替える `sortBy` を、`rec` で書いた図です。

```latex
\text{rec}\;\text{sortBy}\; k := \circ \longrightarrow (:)? \longrightarrow \left\{ \vphantom{\begin{matrix} a \\ a \\ a \\ a \\ a \\ a \\ a \end{matrix}} \right.^{\mathsf{T}(p \mid rest)}_{\mathsf{F}} \begin{array}{l} \mathstrut \\ rest \longrightarrow \text{partition}\,((\circ \longrightarrow k) < (p \longrightarrow k))? \\ \longrightarrow \begin{pmatrix} \circ.\text{kept} \longrightarrow \text{sortBy}\; k \\ \langle p \rangle \\ \circ.\text{dropped} \longrightarrow \text{sortBy}\; k \end{pmatrix} \\ \longrightarrow (\text{\textcircled{1}} \mathbin{\text{++}} \text{\textcircled{2}} \mathbin{\text{++}} \text{\textcircled{3}}) \\[6pt] \langle\rangle \end{array}
```
