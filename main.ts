// The Funniest Thing Your Washing Machine Would Say
// make.fun bounty: u-rainaaprilia-the-funniest-thing-your-washing-f35fe2c3
//
// The entry is a single line, at most 280 characters, in the washing
// machine's own first-person voice, smug about the sock count. The premise
// grows out of the machine's own machinery: it counts every sock that goes
// into the drum, so it knows exactly when one goes missing.
//
// DRAFT (v1) -> FINAL (v2): the v1 draft had three real defects, fixed here.
//   1. Its logic collapsed: the machine accuses the household of lying, then
//      admits it ate the sock itself — if it ate the sock, nobody lied, so
//      the accusation is nonsense and the premise contradicts the punchline.
//   2. Two competing punchlines ("lying" / "earned a snack") split the
//      laugh, and the ending "I've earned a snack" is generic — any
//      appliance could say it, so the line fails the judge's first test
//      (unmistakably a washing machine's voice).
//   3. Throat-clearing ("so either one of you is...") delays the laugh.
// The revision keeps one punchline with logic that holds: the machine
// knows where the seventh sock is and withholds it as leverage until
// somebody cleans its lint trap — machine-only vocabulary, smug from the
// first word to the last, and the laugh lands on the final clause.
//
// This program writes that one line to /output/entry.txt, exactly as the
// judge will read it: no title, no explanation, no stage directions.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I counted seven socks in and six out. I know exactly where the seventh is, and I'm not telling until somebody cleans my lint trap.";

// The gate is strict: 1 to 280 characters, not only whitespace. Fail loudly
// instead of submitting an invalid entry.
if (line.length < 1 || line.length > 280 || line.trim().length === 0) {
  throw new Error(`Line is ${line.length} characters; must be 1-280.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote ${line.length} characters to /output/entry.txt`);
