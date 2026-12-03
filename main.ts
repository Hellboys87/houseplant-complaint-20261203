import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Text-message voice: a blunt status update first, then the punch word last.
// Tightened from 17 to 11 words: "cosplay" is more original than the
// well-worn "born a cactus" phrasing, and landing it as the final word
// gives the complaint its strongest beat at the very end.
const line = "Day seven, no water. I didn't sign up for cactus cosplay.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
