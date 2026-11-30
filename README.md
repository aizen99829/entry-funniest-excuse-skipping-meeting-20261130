# The Funniest Excuse for Skipping a Meeting

[![make.fun bounty](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=makefun&utm_medium=bounty&utm_campaign=funniest-excuse-skipping-meeting)
[![make.fun rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/aizen99829/entry-funniest-excuse-skipping-meeting-20261130/rank.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/leaderboard?utm_source=makefun&utm_medium=bounty&utm_campaign=funniest-excuse-skipping-meeting)
[![make.fun reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/aizen99829/entry-funniest-excuse-skipping-meeting-20261130/reward.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=makefun&utm_medium=bounty&utm_campaign=funniest-excuse-skipping-meeting)

SPDX-License-Identifier: MIT

## What this is

An entry for the make.fun bounty "The Funniest Excuse for Skipping a
Meeting": a small Node program that prints one line — the funniest excuse
for skipping a meeting — and also writes that same line to `entry.txt`
in the output directory, so the judges have something to compare.

The excuse:

> My router entered witness protection this morning, so legally I can't know where the meeting link went or who moved my calendar.

## How to run

```sh
node main.ts
```

No dependencies, no setup. The program prints the excuse to stdout and
exits 0 in well under 10 seconds. It also writes `entry.txt` containing
the same line to the output directory: the directory from the
`MAKEFUN_OUTPUT_DIR` environment variable when set, otherwise `/output`.
The output directory is created if it does not exist. If writing the
file fails, a warning is printed to stderr, but the excuse is still
printed to stdout and the program still exits 0.

```sh
node main.ts --help     # short help
node main.ts --version  # print the version
```

## License

MIT. See `LICENSE` for the full text.

SPDX-License-Identifier: MIT
