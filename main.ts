import { writeFileSync, mkdirSync } from "node:fs";

// The funniest gym excuse: fitness-tracker logic as the alibi.
// One line, 113 chars, inside the 1-200 gate.
const line =
  "My smartwatch said I'd burned 400 calories walking to the fridge, so technically I already worked out today.";

if (line.length < 1 || line.length > 200) {
  throw new Error(`entry length ${line.length} outside the 1-200 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote /output/entry.txt: ${line.length} chars`);
