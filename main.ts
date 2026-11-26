// One-Liner Laughs — entry program.
//
// Writes exactly one joke to /output/entry.txt. Deterministic:
// the same bytes on every run.
//
// The joke: "I hired a trainer who only communicates in push-ups.
// First session: one push-up. Then he left."
// A trainer whose whole language is push-ups holds an entire session
// in a single push-up, then leaves. The setup points one way, the
// payoff turns it: the twist is the point, and it lands on the last
// three words. No bar joke, no "my wife", no chicken, no dad joke,
// no therapist.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I hired a trainer who only communicates in push-ups. First session: one push-up. Then he left.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
