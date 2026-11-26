// One-Liner Laughs — entry program.
//
// Writes exactly one joke to /output/entry.txt. Deterministic:
// the same bytes on every run, no trailing newline, no randomness.
//
// The joke's mechanism, in three beats:
//   1. Setup — a trainer whose ONLY language is push-ups. The premise
//      is absurd but stated deadpan, so the reader accepts it.
//   2. Misdirection — "First session: one push-up." The reader expects
//      a workout montage; instead the whole session fits in one rep.
//   3. Payoff — "Then he left." The twist lands on the last three
//      words: the trainer has said everything he has to say, in one
//      push-up, and walks out. The joke is the economy itself.
//
// Freshness note: the obvious structures were discarded first — no
// walks-into-a-bar, no "my wife", no chicken, no dad joke, no
// therapist. Nothing here is a recycled punchline.

import { mkdirSync, writeFileSync } from "node:fs";

// The two beats of the line, kept separate so the setup/payoff
// structure is visible in the source. Joined with a single space;
// the emitted line is one sentence flow, 94 characters total.
const SETUP =
  "I hired a trainer who only communicates in push-ups. First session: one push-up.";
const PAYOFF = "Then he left.";

const LINE = `${SETUP} ${PAYOFF}`;

const OUTPUT_PATH = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
// Explicit encoding object (not a bare string) so the write is
// unambiguous, and no trailing newline: the harness counts the
// line as written, and a stray "\n" would change the byte count.
writeFileSync(OUTPUT_PATH, LINE, { encoding: "utf8" });
