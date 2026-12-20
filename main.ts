// One Line: The Funniest Excuse for Calling in Sick — make.fun entry.
//
// The excuse borrows the language of a medical note and spends it on
// the least medical condition imaginable: an allergy to meetings.
// That mismatch is the joke — the speaker sounds like they consulted
// a doctor, and the diagnosis turns out to be calendar-shaped. The
// symptoms list sells it, because "eye-rolling and sudden honesty"
// are exactly what a person displays in the third status meeting of
// the week, and everyone reading has either shown them or caused them.
//
// It stays kind rather than bitter: nobody is named, no boss is
// insulted, and the sufferer is clearly the one with the problem.
// The program writes the line to /output/entry.txt, checks the gate
// in code, and verifies the file round-trips, so the sick note
// reaches the judge exactly as it would reach a manager's inbox.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const entry =
  "I can't come in: my doctor says I'm allergic to meetings, and " +
  "the symptoms are eye-rolling and sudden, career-limiting honesty.";

// Gate: UTF-8 text of 1 to 160 characters, not only white space.
if (entry.length < 1 || entry.length > 160) {
  throw new Error("Entry must be 1-160 chars, got " + entry.length);
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}
if (entry.indexOf("\n") !== -1) {
  throw new Error("Entry must be a single line");
}
// One sentence, like a real sick note: a second one would sound
// suspiciously energetic for someone this unwell.
const stops = entry.split(".").length - 1;
if (stops !== 1 || !entry.endsWith(".")) {
  throw new Error("Entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, { mode: 0o644 });
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== entry) {
  throw new Error("Verification failed: /output/entry.txt mismatch");
}
console.log("OK: entry written (" + entry.length + " chars).");
