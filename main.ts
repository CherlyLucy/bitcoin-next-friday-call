// Bitcoin Next Friday: One Number, One Reason
// One exact USD call for Friday Dec 18, 2026, with the single
// market mechanism behind it: a relief bid meets a supply cap.
// BTC just closed its first green week in ten ($47,587 on Sunday,
// ending nine straight weekly losses), so short-covering lifts
// price into Friday; but the Dec 13 push to $48,745 was sold back
// to a ~$47.6k close and ETF demand stays thin after November's
// record outflows, so sellers above $48k pin the print just under
// resistance instead of letting it break through.
// The harness gate allows 1-160 characters in /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "BTC $47,840 Fri Dec 18: the first green week in ten draws short-covering, but sellers above $48k and thin ETF demand pin price just under resistance.";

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
