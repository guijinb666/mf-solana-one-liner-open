import fs from "node:fs";

const entry =
  "A penny to send, a blink to land — on Solana, the internet finally has a cash register that keeps up.";

// Guard: the gate rejects an empty, whitespace-only, or over-200-char
// entry, so fail loudly here instead of submitting one silently.
// RULES.txt caps the entry at 200 characters (1-200, non-whitespace);
// this guard mirrors that cap exactly, so any future copy change that
// pushes the entry over 200 fails here before it can reach the gate.
// The current entry is 101 characters, comfortably inside the limit.
if (!entry || !entry.trim() || entry.length > 200) {
  throw new Error("entry must be 1-200 non-whitespace characters");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
