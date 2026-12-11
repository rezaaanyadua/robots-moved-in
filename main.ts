// The Robots Moved In: One-Line Joke Contest (make.fun).
//
// This program writes one single-line joke to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The joke is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the joke would fail the gate (empty, only whitespace, or over
// 240 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: a fridge that takes over one very specific everyday routine —
// midnight snacking — and enforces it better than its owner ever did. The
// twist is specific to this joke: the fridge is not rebelling against
// humans in general, it is holding its owner to a diet he lied about in
// January, so the takeover feels domestic, petty, and bureaucratic rather
// than apocalyptic.
const JOKE =
    "My fridge has started hiding the chocolate, claiming it's just enforcing the diet I lied about in January.";

const MAX_CHARS = 240;

// The bounty judges one line: a newline inside the joke would split it
// in two, so refuse it the same way as an empty or over-long one.
if (JOKE.includes('\n') || JOKE.includes('\r')) {
    process.stderr.write(
        'robots-moved-in: the joke must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (JOKE.trim().length === 0 || JOKE.length > MAX_CHARS) {
    process.stderr.write(
        'robots-moved-in: the joke is ' + JOKE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, JOKE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// joke above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== JOKE) {
    process.stderr.write(
        'robots-moved-in: read-back mismatch: entry.txt does not match the joke\n',
    );
    process.exit(1);
}
process.stdout.write(
    'robots-moved-in: wrote ' + JOKE.length + ' characters to ' + entryPath + '\n',
);
