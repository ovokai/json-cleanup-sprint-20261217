# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/ovokai/json-cleanup-sprint-20261217/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/ovokai/json-cleanup-sprint-20261217/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Entry for the [make.fun bounty](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88): `main.ts` writes `entry.txt`, the source of a Node.js 22 program that reads a JSON array of objects from stdin, keeps the first record for each `id` (one `Map` pass), sorts the survivors by ascending numeric `id` — negatives and large safe integers included — and writes the resulting JSON array to stdout with every field preserved.

Tested locally on: empty array, negative ids, duplicate ids carrying different data (first wins), `±Number.MAX_SAFE_INTEGER`, nested/null/unicode fields, and a 200k-record input (100k unique, strictly ascending output).
