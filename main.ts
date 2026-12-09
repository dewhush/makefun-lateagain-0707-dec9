import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const LINE =
  "Sorry I'm late, the self-checkout charged my one banana as a bunch and a supervisor had to come count to one.";

const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 140;

/** Validates a single non-blank line within the entry limit; returns its code-point length. */
export function validate(line: string): number {
  const length = [...line].length;
  if (length < MIN_CODE_POINTS || length > MAX_CODE_POINTS) {
    throw new Error(
      `entry must be ${MIN_CODE_POINTS}..${MAX_CODE_POINTS} code points, got ${length}`,
    );
  }
  if (/[\n\r]/.test(line)) {
    throw new Error("entry must be a single line (no \\n or \\r)");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  return length;
}

function main(): void {
  const length = validate(LINE);

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

  console.log(LINE);
  console.log(`length: ${length} code points`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
