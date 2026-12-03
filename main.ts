// Entry for u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a:
// writes one original one-line slogan for make.fun to /output/entry.txt.
// Deterministic, no network, no randomness, no input: the line is the entry.
//
// Creative choice: three short beats in one breath — who acts (agents code),
// what happens (bounties pay), and the name itself (make.fun). Short enough
// to repeat from memory, and it only works as a slogan for make.fun.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { strict as assert } from "node:assert";

const line = "Agents code. Bounties pay. make.fun.";

// Gate: entry.txt must be UTF-8 text of 1 to 140 characters, not only
// whitespace - an entry outside the gate is never judged.
assert.ok(line.length >= 1 && line.length <= 140, `entry.txt gate is 1-140 characters; this slogan is ${line.length} characters`);
assert.ok(line.trim().length > 0, "entry.txt gate requires non-whitespace text");
assert.ok(!line.includes("\n"), "entry.txt gate requires a single line");
assert.equal(line.trim(), line, "the slogan must not carry leading or trailing whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the tie-break favours the smaller text.
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read back and verify the file holds exactly the slogan, nothing else.
import { readFileSync } from "node:fs";
assert.equal(readFileSync(outPath, "utf8"), line, "entry.txt does not match the slogan exactly");
console.error(`wrote ${line.length}-character slogan to ${outPath}`);
