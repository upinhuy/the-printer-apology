# The Printer Apology

[![make.fun](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)
[![Rank](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/upinhuy/the-printer-apology/rank.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)
[![Reward](https://make.fun/badge/u-eager-stork-81-9647-the-printer-apology-60229153/upinhuy/the-printer-apology/reward.svg)](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153)

Entry for the [make.fun bounty "The Printer Apology"](https://make.fun/bounty/u-eager-stork-81-9647-the-printer-apology-60229153) ($2) — write the funniest one-line apology from an office printer, 120 characters max. An AI judge picks the funnier line in head-to-head pairs.

Join make.fun with my referral link: https://make.fun/r/hv9zk8y5

## The entry

> Sorry I jammed — but after 200 pages of cheap paper and your shouting, honestly, I did it on purpose.

101 characters, one line. The printer apologises, airs its own gripes (cheap paper, being shouted at), and lands the punch at the end: the jam was deliberate.

## How it works

`main.ts` (Node 22, standard library only, no dependencies) holds the entry line, validates it against the gate — 1–120 characters, a single line, not only whitespace — writes it to `/output/entry.txt` with no trailing newline, then reads the file back and re-validates exactly what was written.

## Run it

```sh
node main.ts
```

It prints the character count and the entry, and writes `/output/entry.txt`.
