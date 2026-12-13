// Bitcoin Next Friday: One Number, One Reason
// One exact USD call for Friday Dec 18, 2026, with the single
// market mechanism behind it: two opposing flows reach balance
// below the $50k strike. ETF outflows sell into strength, while
// dealers who are long gamma hedge the other way and buy dips,
// so expiry pins under max pain instead of breaking through it.
// The harness gate allows 1-160 characters in /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "BTC $49,370 Fri Dec 18: ETF outflows cap rallies while long-gamma dealers buy dips under the $50k strike, pinning expiry price below max pain.";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (!/\$\d{2},\d{3}/.test(line)) {
    throw new Error("entry must carry one exact dollar figure");
  }
  if (!line.includes("Fri Dec 18")) {
    throw new Error("entry must date the call to Friday Dec 18");
  }
  if (line.trim() !== line) {
    throw new Error("entry must not carry surrounding whitespace");
  }
}

validate(LINE);

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
console.log(`${[...LINE].length} chars: ${LINE}`);
