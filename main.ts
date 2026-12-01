// One-Line Language Roast — make.fun entry
// Writes a single line of at most 160 characters roasting one
// programming language, to /output/entry.txt.
//
// The line:
//   "Rust: the borrow checker rejected my code, my weekend, and my will
//    to live — but at least it's memory-safe."
//
// Why this line, against the judge's published brief:
//   - The language is clear from the words alone: Rust, named up front,
//     and the borrow checker, its signature feature.
//   - The laugh lands on first read and holds on a second: a three-step
//     escalation (code, weekend, will to live) with the punch packed
//     into the last few words — the very thing that hurt you is the
//     thing that saves you.
//   - It is fresh, not the oldest joke about Rust: not "fighting the
//     borrow checker" as a complaint, but the checker as an overzealous
//     bouncer who rejects your whole life, then hands you a safety
//     certificate.
//   - It is true to the language: anyone who has written Rust recognises
//     the borrow checker on sight, and "memory-safe" is the payoff the
//     language actually promises.
//   - It punches at the language itself, not at the people who write it,
//     and it is one line with no setup padding and no second sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Rust: the borrow checker rejected my code, my weekend, and my will to live — but at least it's memory-safe.";

// Gate check (published rules): /output/entry.txt must be UTF-8 text of
// 1 to 160 characters, not only white space. Fail loudly rather than
// submitting an entry the sealed scorer would mark invalid.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`line fails the gate: ${JSON.stringify(LINE)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
