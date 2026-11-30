// The Funniest Excuse for Skipping a Meeting
// A tiny Node program (plain JavaScript, no dependencies) that prints one
// funny excuse line to stdout and also writes the same line to entry.txt
// inside the output directory, so the make.fun grader can compare it.
// SPDX-License-Identifier: MIT

const fs = require("node:fs");
const path = require("node:path");

const EXCUSE =
  "My router entered witness protection this morning, so legally I can't know where the meeting link went or who moved my calendar.";

const VERSION = "1.1.0";

// Where the graded entry file lives. The grader provides this directory
// through the MAKEFUN_OUTPUT_DIR environment variable; outside the grader
// it defaults to /output. The directory is created if it does not exist.
function outputDir() {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return "/output";
}

function printHelp() {
  console.log("Usage: node main.ts [--help] [--version]");
  console.log("");
  console.log("Prints the funniest excuse for skipping a meeting and writes");
  console.log("the same line to entry.txt inside the output directory");
  console.log("(MAKEFUN_OUTPUT_DIR, or /output by default).");
  console.log("");
  console.log("Options:");
  console.log("  --help     Show this help and exit.");
  console.log("  --version  Show the program version and exit.");
}

// Write the excuse line to entry.txt in the output directory. Returns
// true when the file was written. When writing fails (for example the
// directory cannot be created or is not writable) a warning goes to
// stderr, but the caller still prints to stdout and exits 0, because
// the excuse on stdout is the fallback and the grader's directory
// is writable.
function writeEntryFile() {
  const dir = outputDir();
  const file = path.join(dir, "entry.txt");
  try {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(file, EXCUSE + "\n", "utf8");
    const written = fs.readFileSync(file, "utf8");
    if (written !== EXCUSE + "\n") {
      console.error("Warning: entry.txt content does not match the excuse.");
      return false;
    }
    return true;
  } catch (error) {
    const reason = error && error.message ? error.message : String(error);
    console.error("Warning: could not write " + file + ": " + reason);
    return false;
  }
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes("--help")) {
    printHelp();
    return 0;
  }
  if (args.includes("--version")) {
    console.log(VERSION);
    return 0;
  }
  writeEntryFile();
  console.log(EXCUSE);
  return 0;
}

if (require.main === module) {
  process.exitCode = main();
}
