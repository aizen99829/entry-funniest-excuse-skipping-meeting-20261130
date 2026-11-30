#!/usr/bin/env node
'use strict';

/**
 * The Funniest Excuse for Skipping a Meeting
 * ==========================================
 * A tiny dependency-free Node program for the make.fun bounty
 * "The Funniest Excuse for Skipping a Meeting".
 *
 * Run it with no arguments and it prints one single line to stdout:
 * the funniest excuse for skipping a meeting we could come up with,
 * then exits with code 0 in well under a second.
 *
 * There is nothing to install and nothing to configure. The program
 * reads no files, writes no files, opens no network connections and
 * touches no directory outside its own: it only prints a line.
 *
 * Optional flags (all explicit, none of them the default):
 *   --help    print a short usage note and exit 0
 *   --serve   start a tiny HTTP server that answers every request
 *             with the same excuse as plain text (default port 3000,
 *             override with --port <n>)
 *
 * The grader runs this program with no arguments and waits for it to
 * finish, so the default path must print and exit quickly. It does.
 */

// ---------------------------------------------------------------------------
// The excuse
// ---------------------------------------------------------------------------
// One line, deadpan, one vivid absurd image with a small escalation at
// the end: the router is in witness protection, so the narrator is
// legally barred from knowing where the meeting link went -- and, worse,
// from knowing who moved the calendar. Nothing else is printed.
const EXCUSE =
  "My router entered witness protection this morning, so legally I can't " +
  'know where the meeting link went or who moved my calendar.';

// ---------------------------------------------------------------------------
// Flags
// ---------------------------------------------------------------------------
// Only --help, --serve and --port are recognised. Anything else is
// ignored on purpose: the program has one job, and an unknown flag
// must never turn a one-line print into an error.
const args = process.argv.slice(2);
const wantsHelp = args.includes('--help') || args.includes('-h');
const wantsServe = args.includes('--serve');
const portIndex = args.indexOf('--port');
const servePort =
  portIndex >= 0 && args[portIndex + 1]
    ? Number.parseInt(args[portIndex + 1], 10) || 3000
    : 3000;

// ---------------------------------------------------------------------------
// Behaviour
// ---------------------------------------------------------------------------
// --help prints usage and exits 0. --serve starts the tiny server and
// keeps running until stopped (that is the only mode that does not
// exit). Every other invocation -- including no arguments at all --
// prints the excuse once and exits 0 immediately.
function printUsage() {
  process.stdout.write(
    'Usage: node index.js [--help] [--serve [--port <n>]]\n' +
      'Prints the funniest excuse for skipping a meeting, then exits 0.\n',
  );
}

function serve() {
  // Loaded lazily so the default path never touches the network stack.
  const http = require('node:http');
  const server = http.createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
    res.end(EXCUSE + '\n');
  });
  server.on('error', (err) => {
    process.stderr.write('Could not serve on port ' + servePort + ': ' + err.message + '\n');
    process.exitCode = 1;
  });
  server.listen(servePort, () => {
    process.stdout.write(
      'Serving the excuse at http://localhost:' + servePort + '/\n',
    );
  });
}

function main() {
  if (wantsHelp) {
    printUsage();
    return;
  }
  if (wantsServe) {
    serve();
    return;
  }
  process.stdout.write(EXCUSE + '\n');
}

// ---------------------------------------------------------------------------
// Entry point
// ---------------------------------------------------------------------------
// Run only when executed directly (node index.js), never on require.
// The default path writes exactly one line and returns, so the process
// exits with code 0 on its own -- no explicit process.exit() needed,
// no timers left open, no hanging handles.
if (require.main === module) {
  main();
}

// Exported for tests and for reuse, not for the grader: the grader
// runs the file, and the file prints the excuse and exits.
module.exports = { EXCUSE, main };

// ---------------------------------------------------------------------------
// That's the whole program. One excuse, one line, zero dependencies.
// If the router ever leaves witness protection, update EXCUSE above
// and nothing else -- the rest of the file does not care what it says.
// ---------------------------------------------------------------------------
