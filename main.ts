import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const trimmed = raw.trim();
const first = trimmed.split("\n").find((line) => line.trim().length > 0);
if (first === undefined) {
  console.error("error: entry.txt contains no non-empty line");
  process.exit(1);
}
console.log(first.trim());
