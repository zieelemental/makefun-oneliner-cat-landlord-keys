import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate excuses considered (fresh angle required: no alarm-quit,
// no ghosted bus, no highway group project from our earlier entry):
//
// 1. "My calendar moved our 9 a.m. to 'whenever' and I took it as a
//    personal growth opportunity."
//    Rejected: clever, but abstract; no physical obstacle causing lateness.
// 2. "My cat sat on my laptop and declined the 9 a.m. meeting with her butt."
//    Rejected: funny image, but reads as missing a meeting, not arriving late.
// 3. "The elevator stopped at every floor like it was running for mayor,
//    and I was its campaign manager."
//    Rejected: strong metaphor, yet the narrator's role muddies the excuse.
// 4. "My coffee machine needed a software update, a restart, and a moment
//    to find itself."
//    Rejected: relatable tech joke, but coffee is a weak reason to be late.
// 5. "My boss said 'think outside the box,' so I stayed outside the building."
//    Rejected: neat wordplay, but it sounds deliberately defiant, not late.
// 6. "I snoozed eight times, each with increasing confidence I would teleport."
//    Rejected: snooze jokes are overused and admit plain oversleeping.
// 7. Winner below: a cat physically blocks the keys (clear cause of
//    lateness), "tiny landlord collecting overdue rent" gives a specific
//    visual twist, and "negotiations took an hour" lands the punchline
//    as the final beat instead of explaining the joke afterward.

// Beats: obstacle -> absurd characterization -> consequence/punchline.
const beats = [
  "My cat sat on my car keys",
  "like a tiny landlord collecting overdue rent,",
  "and negotiations took an hour.",
] as const;

const entry = beats.join(" ");

// Guards: enforce the bounty rules locally so a future wording tweak
// cannot silently break them (one line, at most 160 characters).
const MAX_CHARS = 160;
for (const beat of beats) {
  if (beat.trim() !== beat || beat.length === 0) {
    throw new Error(`malformed beat: ${JSON.stringify(beat)}`);
  }
}
if (entry.length === 0) throw new Error("entry must not be empty");
if (entry.length > MAX_CHARS) {
  throw new Error(`entry is ${entry.length} chars, limit is ${MAX_CHARS}`);
}
if (/[\r\n]/.test(entry)) throw new Error("entry must be a single line");
if (entry !== entry.trim()) throw new Error("entry has surrounding whitespace");
if (/ {2,}/.test(entry)) throw new Error("entry contains a double space");
if (!/[.!?]$/.test(entry)) throw new Error("entry must end with punctuation");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
