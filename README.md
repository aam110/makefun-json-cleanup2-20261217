# JSON Cleanup Sprint — First Record Wins, Exact Numeric Sort

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/aam110/makefun-json-cleanup2-20261217/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/aam110/makefun-json-cleanup2-20261217/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Bounty: https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88

## What it does

`main.ts` writes one text, `entry.txt`, containing the source code of a
Node.js 22 JavaScript program (standard library only). That program reads a
JSON array of objects from stdin, keeps the **first** record for each `id`,
sorts the survivors by ascending numeric `id`, and writes the JSON array to
stdout with every field preserved.

## Correctness choices

- **First wins, whole record:** a single `Map` stores the first record object
  for each id and never replaces it. Later duplicates — even with different
  payloads — are dropped entirely, and because the stored object is untouched,
  all fields and their original order survive to the output.
- **`-0` versus `0`:** `Map` keys use SameValueZero equality, so `-0` and `0`
  are correctly treated as the same id; whichever appears first is kept.
- **Safe-integer extremes:** ids may reach ±9007199254740991, where the usual
  `a.id - b.id` comparator can overflow beyond 2^53 and lose precision. The
  program uses an explicit three-way `</>` comparison instead, which is exact
  for every safe-integer pair and orders negatives numerically
  (for example `-10 < -2 < 0`).
- **Empty input:** an empty array flows through the same code path and
  naturally produces `[]` — no special case needed.

## Efficiency choices

One synchronous stdin read, one linear pass to deduplicate, one sort of the
survivors, and a single `JSON.stringify` write to stdout. Nothing is
quadratic, nothing is rescanned, and there is no extra logging — stdout
carries only the resulting JSON array.
