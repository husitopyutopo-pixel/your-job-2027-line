// One-line prediction about what AI does to one specific job by 2027.
// Writes the line to /output/entry.txt.
// Gate: the output must be UTF-8 text of 1 to 140 characters,
// not only whitespace, and a single sentence.
// Determinism: the line is a fixed string constant, so the program
// takes no input and uses no network, clock, or randomness.
// Added note: the sealed gate applies to the written file itself:
// it must be 1 to 140 characters, not only whitespace, and a
// single sentence.
// A fixed constant removes every source of variation: no input,
// no clock, no randomness, and no network call can change it.
// Therefore every run writes the same constant, producing
// byte-for-byte identical output each time.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027, AI will settle every insurance claim from photos alone, and adjusters will survive explaining why a flood was just a leak.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
