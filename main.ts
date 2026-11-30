// main.ts — The Funniest Excuse for Skipping a Meeting (make.fun program/v1)
//
// A tiny dependency-free Node program. Run with no arguments and it prints
// one line: the funniest excuse for skipping a meeting, then exits.
//
// Written in plain JavaScript syntax (no type annotations, no enums, no
// features that need a transform step) so Node 22 can run this .ts file
// directly. No Deno APIs, no file reads or writes, and no network calls on
// the default path.

const EXCUSE =
  "My router entered witness protection this morning, so legally I can't know where the meeting link went or who moved my calendar.";

const VERSION = "1.0.0";

// Short help text shown for --help. Kept separate so the default path stays
// a single print of the excuse above.
const HELP = [
  "funniest-excuse — print the funniest excuse for skipping a meeting",
  "",
  "Usage:",
  "  node main.ts            print the excuse and exit",
  "  node main.ts --help     show this help and exit",
  "  node main.ts --version  print the version and exit",
  "  node main.ts --serve    serve the excuse over HTTP (port $PORT or 3000)",
  "",
  "The excuse is one line of plain text on stdout. Nothing else is printed.",
].join("\n");

// Parse the (very small) flag set. Only --help and --serve are recognised;
// anything else is reported on stderr and the process exits non-zero.
function parseFlags(argv) {
  const flags = { help: false, serve: false, version: false };
  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") {
      flags.help = true;
    } else if (arg === "--version" || arg === "-v") {
      flags.version = true;
    } else if (arg === "--serve") {
      flags.serve = true;
    } else {
      process.stderr.write(`Unknown option: ${arg}\n`);
      process.stderr.write("Run `node main.ts --help` for usage.\n");
      process.exit(2);
    }
  }
  return flags;
}

// Print the excuse, exactly one line, then return. The newline comes from
// console.log, so stdout holds the excuse plus a single trailing newline.
function printExcuse() {
  console.log(EXCUSE);
}

// Print the help text and return.
function printHelp() {
  console.log(HELP);
}

// Print the program version and return.
function printVersion() {
  console.log(`funniest-excuse ${VERSION}`);
}

// Optional server mode, only behind the explicit --serve flag. Serves the
// excuse as plain text on every request. Uses only the Node built-in http
// module; nothing is read from or written to disk.
async function serveExcuse() {
  const http = await import("node:http");
  const port = Number(process.env.PORT || 3000);
  const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
    res.end(EXCUSE + "\n");
  });
  server.listen(port, () => {
    console.log(`funniest-excuse listening on http://localhost:${port}/`);
  });
}

// Entry point: help wins over serve, serve runs the server, and the default
// (no flags) just prints the excuse and exits with code 0.
function main() {
  const flags = parseFlags(process.argv.slice(2));
  if (flags.help) {
    printHelp();
    return;
  }
  if (flags.version) {
    printVersion();
    return;
  }
  if (flags.serve) {
    serveExcuse();
    return;
  }
  printExcuse();
}

main();
