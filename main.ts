// One Word for Your Wi-Fi — make.fun entry
// Writes exactly one word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, stdlib only. No network, no randomness, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word: "Ghosting".
// Home Wi-Fi ghosts you — full bars one second, gone mid-sentence the next,
// no explanation, no goodbye. It is the one word every household recognises
// instantly, and it doubles as a perfect network name.
const WORD = "Ghosting";

function validate(word: string): void {
  if (word.length === 0) throw new Error("entry must not be empty");
  if (word.length > 20) throw new Error("entry must be at most 20 characters");
  if (word.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (word.trim() !== word) throw new Error("entry must not have surrounding whitespace");
  if (/\s/.test(word)) throw new Error("entry must be exactly one word");
  if (!/^[A-Za-z]+$/.test(word)) throw new Error("entry must be letters only");
  // The gate counts characters; keep the byte length safely inside it too.
  if (Buffer.byteLength(word, "utf8") > 20) {
    throw new Error("entry must be at most 20 bytes");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(WORD);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
