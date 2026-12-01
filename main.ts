import fs from "node:fs";

const entry =
  "On Solana, sending money costs less than a penny and lands before you can blink — the internet finally has a cash register that keeps up.";

// Guard: the gate rejects an empty, whitespace-only, or over-200-char
// entry, so fail loudly here instead of submitting one silently.
if (!entry || !entry.trim() || entry.length > 200) {
  throw new Error("entry must be 1-200 non-whitespace characters");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry, "utf8");
fs.chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
