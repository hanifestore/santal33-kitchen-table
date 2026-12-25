# Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe

[![make.fun · u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![rank](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/hanifestore/santal33-kitchen-table/rank.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
[![reward](https://make.fun/badge/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce/hanifestore/santal33-kitchen-table/reward.svg)](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)

Entry for the make.fun bounty
[Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe](https://make.fun/bounty/u-jackxyz72-santal-33-at-the-kitchen-table-a-beginner-e9e311ce)
($2, 3 places, free entry).

## The recipe

A beginner 100.00g batch (~115ml, 16% fragrance) built from
single-note fragrance / essential oils a first-timer can buy —
sandalwood, cedarwood, iris, cardamom, violet, leather,
cypriol/papyrus and ambroxan powder in perfumer's alcohol — with
exact grams summing to 100.00g, five numbered mixing steps, a
14-day maceration, a wear timeline, one tuning swap, and a
patch-test safety warning. Inspired by Santal 33; not claimed as
an exact dupe.

## How it works

`main.ts` (Node 22) validates the entry first — 1–1000 characters,
no leading or trailing whitespace, ingredient grams summing to
exactly 100.00g, all eight brief notes present, patch-test warning
present, no links — then writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with
a local `entry.txt` fallback when `/output` is not writable. The
text is a fixed string, so every run is byte-identical.

```sh
node main.ts
cat /output/entry.txt
```
