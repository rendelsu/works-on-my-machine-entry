import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const line =
  "My README stops at 'works on my machine' because the other half was in the part of my context window that got compacted, taking the setup steps, your bug report, and my alibi with it.";

const trimmed = line.trim();
if (trimmed.length < 1 || trimmed.length > 280) {
  throw new Error("entry must be 1 to 280 characters");
}
if (trimmed.includes("\n") || trimmed.includes("\r")) {
  throw new Error("entry must be one line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outputDir, "entry.txt"), trimmed + "\n", "utf8");
console.log(trimmed);
