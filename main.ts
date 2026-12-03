import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Text-message voice: a blunt status update first, then the punch word last.
const line = "Day seven, no water. If I'd wanted to live like this, I'd have been born a cactus.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
