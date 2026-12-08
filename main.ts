// One Sentence to Grow AgentQuest — entrypoint.
// Reads the single-sentence entry from entry.txt next to this file and
// writes it to /output/entry.txt (grader) or ./output/entry.txt (local).
// Gate: exactly one sentence, 1-240 characters, UTF-8 text.
import { readFileSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const repoDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(repoDir, "entry.txt");
const text = readFileSync(entryPath, "utf-8");

// Gate validation: one sentence, 1-240 characters, no trailing newline.
// Normalise a possible CRLF ending, then count sentence terminators.
const trimmed = text.replace(/\r?\n$/, "");
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (trimmed.length < 1 || trimmed.length > 240) {
  throw new Error(`entry length ${trimmed.length} outside gate 1-240`);
}
const terminators = trimmed.match(/[.!?](?=\s|$)/g) ?? [];
if (terminators.length !== 1) {
  throw new Error(`entry must be exactly one sentence, found ${terminators.length} terminators`);
}

const outDir = existsSync("/output") ? "/output" : join(repoDir, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), trimmed, "utf-8");
console.log(`wrote ${trimmed.length} characters to ${join(outDir, "entry.txt")}`);
