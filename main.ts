// One text from a dog who picked the wrong cat to befriend.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Trimmed after the first draft ran 169 chars, over the 160-char gate:
// "mom," opens it like a real text, "striped cat" keeps the skunk joke
// without naming it, and the named aunt carol lands the last detail.
const text =
  "mom, the striped cat by the shed sprayed me with a chemical weapon. throw tomato juice over the fence. tell aunt carol dinner's off. i am the smell now.";

if (text.length < 1 || text.length > 160) {
  throw new Error(`entry must be 1-160 chars, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`${text.length} chars: ${text}`);
