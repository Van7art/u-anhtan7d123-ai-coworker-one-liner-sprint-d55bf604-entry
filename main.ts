// AI Coworker One-Liner Sprint — winning variant C (absurd):
// a raise paid in context window, with perfect recall of your mistakes.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My AI coworker asked for a raise, so I gave it a bigger context window; now it remembers all my mistakes since onboarding.";

const trimmed = line.trim();
if (!trimmed) {
  throw new Error("Entry line must not be empty.");
}
if (/[\r\n]/.test(trimmed)) {
  throw new Error("Entry must be a single line.");
}
if (trimmed.length > 199) {
  throw new Error(`Entry is ${trimmed.length} characters; the limit is 199.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${trimmed}\n`, "utf8");
console.log(trimmed);
