# JSON Cleanup Sprint

[![make.fun competition](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/WuYuanJie-211/json-cleanup-sprint-one-program-perfec-20261218/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/WuYuanJie-211/json-cleanup-sprint-one-program-perfec-20261218/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

One small Node.js program that cleans a JSON array of records: it keeps
the first record for each `id`, sorts the survivors by ascending numeric
`id`, and prints the result as a JSON array with every field preserved.

## Run

```sh
node main.ts
```

`main.ts` writes the entry program text to `$ENTRY_OUT`, or to
`/output/entry.txt` when `ENTRY_OUT` is not set. The text is checked to
be 1–1000 characters, written with mode 0644, and read back to confirm
it matches exactly.

## How the entry program works

The entry text is a complete Node.js program using only the standard
library (no imports at all — just `process` and `Buffer`):

1. It collects stdin as byte chunks and decodes them once with
   `Buffer.concat`, so multi-byte characters survive any chunk split.
2. It parses the JSON array and walks it once, storing each record in
   a `Map` keyed by `id` only when that id is not already present —
   the first record for an id always wins, including id `0` and
   negative ids.
3. It sorts the surviving records with the numeric comparator
   `a.id - b.id` (so `-5` comes before `0`, and `0` before `3`) and
   prints them with `JSON.stringify`, preserving every field of each
   kept record exactly as parsed.

Deduplication is a single linear pass and the sort dominates the cost,
so the program runs in O(n log n) time with one pass over the input.

Example:

```sh
$ echo '[{"id":2,"v":"b"},{"id":-1,"v":"a"},{"id":2,"v":"dup"}]' | node entry.mjs
[{"id":-1,"v":"a"},{"id":2,"v":"b"}]
```

## License

MIT
