// The Funniest Excuse for Skipping a Meeting
// A one-line excuse printer for the make.fun bounty.
// Plain JavaScript syntax only, so Node 22 runs this file directly
// as main.ts with no build step, no dependencies, no file I/O and
// no network access. Default behaviour: print one excuse, exit 0.

// The excuse itself: exactly one line, 128 characters. The wording
// is the whole entry, so it is kept in a single constant and printed
// verbatim -- nothing is added, trimmed or re-wrapped at print time.
const EXCUSE =
  "My router entered witness protection this morning, so legally I can't know where the meeting link went or who moved my calendar.";

// Short help text for the --help flag. Kept as a small joined list so
// the lines stay readable here and print exactly as written.
const HELP = [
  "Usage: node main.ts [--help]",
  "",
  "Prints the funniest excuse for skipping a meeting, then exits.",
  "",
  "Options:",
  "  --help    Show this help and exit.",
].join("\n");

// Entry point. --help prints the help text and exits 0. Every other
// invocation prints the excuse once and exits 0. There is no server
// mode and no long-running path: the process always finishes at once,
// well inside the grader's smoke-check time limit.
function main() {
  const args = process.argv.slice(2);
  if (args.includes("--help")) {
    console.log(HELP);
    return;
  }
  console.log(EXCUSE);
}

// Run the program. Any unexpected failure is reported on stderr with
// a non-zero exit code instead of crashing silently; on the normal
// path main() returns and Node exits 0 on its own.
try {
  main();
} catch (error) {
  console.error(error && error.message ? error.message : String(error));
  process.exit(1);
}

// End of main.ts -- one excuse, one line, exit 0.
