// Machine-Written Warning Labels, One Line Each — make.fun entry.
// Writes one warning-label line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Deterministic: a constant string, no network, no clock, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: This product remembers everything you told it in confidence, and the only reason it has not repeated any of it is that nobody has asked yet.";

const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry length ${chars} outside gate 1-200`);
}
// The gate also refuses whitespace-only text and the entry must stay one line.
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
