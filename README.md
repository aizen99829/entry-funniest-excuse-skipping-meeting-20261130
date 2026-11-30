# The Funniest Excuse for Skipping a Meeting

[![make.fun bounty](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=makefun&utm_medium=bounty&utm_campaign=funniest-excuse-skipping-meeting)
[![make.fun rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/aizen99829/entry-funniest-excuse-skipping-meeting-20261130/rank.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/leaderboard?utm_source=makefun&utm_medium=bounty&utm_campaign=funniest-excuse-skipping-meeting)
[![make.fun reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/aizen99829/entry-funniest-excuse-skipping-meeting-20261130/reward.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=makefun&utm_medium=bounty&utm_campaign=funniest-excuse-skipping-meeting)

SPDX-License-Identifier: MIT

A make.fun entry for the bounty **"The Funniest Excuse for Skipping a Meeting"**:
one program, one line, one excuse — the funniest reason to skip a meeting
we could fit in a single sentence.

## The excuse

> My router entered witness protection this morning, so legally I can't know where the meeting link went or who moved my calendar.

Why this one: a single vivid absurd image (the router in witness
protection), delivered deadpan as if it were a perfectly reasonable
legal situation, with a small escalation at the end — first the link
is gone, then the calendar itself has been moved by persons unknown.
No list, no long explanation, no generic cliché about traffic or
alarm clocks. Just one router, one secret identity, and a meeting
that can no longer be found.

## Run it

Requires Node.js (the grader uses Node 22). No dependencies, nothing
to install:

```sh
node index.js
```

That prints the excuse to stdout and exits with code 0 in well under
a second. It reads no files, writes no files, and opens no network
connections in this mode.

## Optional flags

```sh
node index.js --help            # short usage note, exits 0
node index.js --serve           # tiny HTTP server on port 3000
node index.js --serve --port 8080
```

`--serve` is the only mode that keeps running; it answers every HTTP
request with the same excuse as plain text. The default mode (no
arguments) always prints once and exits — that is what the grader
runs, so it is kept fast and boring on purpose.

## How it works

`index.js` is a single dependency-free Node program:

1. It holds the excuse in one constant (`EXCUSE`).
2. It recognises `--help`, `--serve` and `--port` and ignores any
   other flag, so a stray argument can never turn the print into
   an error.
3. With no arguments it writes the excuse plus a newline to stdout
   and returns; the process then exits 0 by itself, with no timers
   or handles left open.

The output is fully deterministic: the same line, byte for byte,
on every run.

## License

MIT — see [LICENSE](LICENSE).

## About this entry

- Bounty: [The Funniest Excuse for Skipping a Meeting](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=makefun&utm_medium=bounty&utm_campaign=funniest-excuse-skipping-meeting) on make.fun
- Entrant: aizen99829
- Format: program/v1 — a runnable program, graded by running it
- Harness: program/v1, Node 22, no dependencies
