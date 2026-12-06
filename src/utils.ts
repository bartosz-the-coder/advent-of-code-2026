import { existsSync, readFileSync } from "node:fs";

/**
 * Reads `input.txt` from the same folder as the given module URL.
 * Pass `import.meta.url` from the day's `index.ts`.
 */
export function readInput(moduleUrl: string): string {
  const file = new URL("./input.txt", moduleUrl);

  if (!existsSync(file)) {
    throw new Error(
      `Missing puzzle input: save it to ${file.pathname} (it is git-ignored).`,
    );
  }

  return readFileSync(file, "utf8").trimEnd();
}
