// One Word for Your Wi-Fi — make.fun entry
// Writes exactly one word to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, stdlib only. No network, no randomness, no secrets.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Why "Ghosting" wins as a network name: every household has lived it —
// full bars one second, dropped mid-sentence the next, no explanation, no
// goodbye. The word is instantly recognisable, funny on a router label, and
// memorable enough that neighbours remember whose network it is. It also
// reads as a verb and a mood at once, which most one-word names cannot do.
const NETWORK_NAME_WORD = "Ghosting";
const WORD = NETWORK_NAME_WORD;

function validate(word: string): void {
  if (word.length === 0) throw new Error("entry must not be empty");
  if (word.length > 20) throw new Error("entry must be at most 20 characters");
  if (word.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (word.trim() !== word) throw new Error("entry must not have surrounding whitespace");
  if (/\s/.test(word)) throw new Error("entry must be exactly one word");
  if (!/^[A-Za-z]+$/.test(word)) throw new Error("entry must be letters only");
  // A generic word is not an answer: the entry must be a distinctive name,
  // not the thing itself. "WiFi", "Wireless" and friends describe every
  // network, so they can never be the one word for yours.
  const GENERIC_WORDS = ["wifi", "wireless", "internet", "network", "router"];
  if (GENERIC_WORDS.includes(word.toLowerCase())) {
    throw new Error("entry must not be a generic word");
  }
  // The gate counts characters; keep the byte length safely inside it too.
  if (Buffer.byteLength(word, "utf8") > 20) {
    throw new Error("entry must be at most 20 bytes");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validate(WORD);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
