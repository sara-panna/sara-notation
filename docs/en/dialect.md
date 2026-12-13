# Your own words

sara notation is a notation for writing by hand. The notes you write on paper are yours, so once you are used to it, you may change symbols and names into your own words. This site calls such a rewritten way of writing a **dialect**.

If you try to keep every rule from the start, you end up learning two ways of writing, the school way and sara notation, and that is tiring. It is not something to obey, but something to make fit your own hand as you use it.

## How this relates to the standard rules

The source of truth for the rules is the [sara-lang specification](https://github.com/sara-panna/sara-lang/blob/main/docs/en/language-spec.md), which covers the form you type and hand to a machine. On paper, abbreviating "as long as a person can read it one way" is already allowed ([Handwriting abbreviations in the Paper Notation Guide](01-paper-notation.md#handwriting-abbreviations)). A dialect extends that into your own notes.

- In your own notes, you may write in a dialect.
- When you show someone else or run it on a machine, go back to the standard form. A small dictionary of your own at the edge of your notes makes going back easy.

## Guidelines for changing things

1. **Do not shift the meaning.** Shorten things or pick easier words, but keep what they do.
2. **One mark, one meaning.** Do not reuse a symbol you already use for something else.
3. **Start with what is tedious.** Dialects are usually born from "writing this every time is a chore".

## Examples of dialect

Some of the dialect that came up from readers' feedback while these pages were rewritten. Each was born on finding something tedious or hard to read.

| Dialect | Meaning | Standard form |
|---|---|---|
| `(×3)` | drop `◦` when the hole is at the left end | `(◦ × 3)` |
| pi / bu | upper / lower path of a two-way split | 𝕋 / 𝔽 (`Up` / `Down` when typed) |
| ticket gate | ask and split in two; the person goes on to the platform | sensor `?` |
| pibu / pi-only / bu-only | split into two groups / keep the upper / keep the lower | `partition` / `keep` / `drop` |
| the rest | the last arm of a branch, catching everyone left | `else` |
| underlay | the line below the body and the in-between names written there | `where` |
| stamp | press the same box on everyone in a list | roof with `*` on its shoulder (map) |
| sandwich | squeezing a function from front and back | (composed functions) |
| snowball, core | roll in one at a time from the end / the starting value | roof with `↗` on its shoulder (`fold_left`) and its initial value |
| catch | the reading of `↦`; she drew the vertical bar thick | `↦` |
| 田 (rice field) | every pairing (a list of all pairs); × is taken by multiplication | (Cartesian product at university) |
| ridge | "given that"; make the fenced-off part the new whole | (restriction in conditional probability) |
| lay down | a list of bundles into a bundle of lists | transpose `⊤` |
| round and round | the tag of a box that may use itself; it needs an arm that stops | `rec` |
| join | the reading of `++`, since it is not addition | `++` |

The reasons for changing things are roughly three.

- **It is tedious.** If writing `◦` every time annoys you, you can drop it, as in `(×3)`.
- **Symbols are fought over.** You may want to keep `?` for "I don't know" in your notes, and × is multiplication, so every pairing could be 田. One symbol with two meanings is hard to read.
- **English looks like another subject.** Writing math by hand and then meeting `partition` or `else` can feel like doing some other subject, not math.

While making dialects, you may reach a standard rule on your own. Deciding "`( )` is only for bundles", for example, is the same as the standard "one job per bracket".

## Not everything is made easy

sara notation keeps a few spots that take a little effort by hand. With no effort at all, no dialect would ever be born. Make everything easy, and the fun of making your own way of writing goes too.

The spots that take effort are also an entrance to making your own way of writing. Where you wanted to change things is a record of how you think.

Next: [The same paper runs on a machine](runs.md).
