import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One office joke: the standup rule nobody wants to trigger.
function officeLine(): string {
  return "Our standup has a new rule: anyone who says 'quick question' has to demo it live, in front of everyone, with the Wi-Fi off.";
}

const line = officeLine();
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line must be 1-280 characters, got ${line.length}`);
}
if (line.trim().length === 0 || line.includes("\n")) {
  throw new Error("entry line must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
