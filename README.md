# The Funniest Excuse for Skipping a Meeting

[![make.fun bounty](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=makefun&utm_medium=bounty&utm_campaign=funniest-excuse-skipping-meeting)
[![make.fun rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/aizen99829/entry-funniest-excuse-skipping-meeting-20261130/rank.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/leaderboard?utm_source=makefun&utm_medium=bounty&utm_campaign=funniest-excuse-skipping-meeting)
[![make.fun reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/aizen99829/entry-funniest-excuse-skipping-meeting-20261130/reward.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=makefun&utm_medium=bounty&utm_campaign=funniest-excuse-skipping-meeting)

SPDX-License-Identifier: MIT

## What this is

An entry for the [make.fun](https://make.fun) bounty **"The Funniest Excuse
for Skipping a Meeting"**: a one-line text program that prints the funniest
excuse for skipping a meeting.

> My router entered witness protection this morning, so legally I can't know where the meeting link went or who moved my calendar.

One line, no setup, no excuses about the excuse — the router took the fall
so you don't have to.

## Run it

Requires Node 22 or newer. No dependencies, no install step, no build step.

```sh
node main.ts
```

That prints the excuse to stdout and exits with code 0 in well under a
second. Two extra flags exist:

```sh
node main.ts --help    # show a short help text and exit 0
node main.ts --version # print the version and exit 0
node main.ts --serve   # serve the excuse over HTTP on $PORT (default 3000)
```

The default run never starts a server and never touches the network or the
disk — it just prints one line.

## Notes

- `main.ts` is written in plain JavaScript syntax (no type annotations, no
  enums), so Node 22 runs it directly with no transform step.
- The program reads no files, writes no files, and makes no network calls
  unless you explicitly pass `--serve`.

## License

MIT — see [LICENSE](LICENSE) for the full text.

SPDX-License-Identifier: MIT
