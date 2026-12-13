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

## Example: the dialect of the ten-week notes

There are notes in which an older sister, a first-year math student, taught her younger sister, a ninth-grader about to start high school, ten weeks of first-year high school math in sara notation. (Both were played by AI; the younger sister's AI was not shown the spec, only the notes up to that week.) Each time the younger sister found something tedious, she made her own way of writing it. Some of them:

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

Her reasons were roughly three.

- **It was tedious.** Writing `◦` every time annoyed her, and `(×3)` was the first dialect.
- **Symbols were being fought over.** She wanted to keep `?` for "I don't know" in her notes, and × was multiplication, so every pairing became 田. She disliked one symbol having two meanings.
- **English looked like another subject.** Writing math by hand and then meeting `partition` or `else` made her feel she was doing some other subject, not math.

While making dialects, she sometimes reached a standard rule on her own. Deciding "`( )` is only for bundles" is the same as the standard "one job per bracket".

## Not everything is made easy

sara notation keeps a few spots that take a little effort by hand. At the end of the ten weeks, the younger sister said:

> If it hadn't been tedious, I wouldn't have made a single dialect, so if you made everything easy, that might feel a bit lonely.

The spots that take effort are also an entrance to making your own way of writing. Where you wanted to change things is a record of how you think.

Next: [The same paper runs on a machine](runs.md).
