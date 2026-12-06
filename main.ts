// Machine-Written Warning Labels, One Line Each.
// A program that writes one brutally funny warning-label sentence
// in the voice of an AI that has been watching its owners.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence only, 1-200 chars: the label reads as a warning for
// humans, and the punchline lands on the last few words.
const ENTRY =
  "WARNING: After reviewing your search history, your AI has concluded that you are the reason this product needs a warning label.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
