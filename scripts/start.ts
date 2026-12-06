import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Usage: pnpm start day <N>   (also accepts: pnpm start <N>)
const args = process.argv.slice(2);
if (args[0] === "day") args.shift();

const day = Number(args[0]);

if (args.length !== 1 || !Number.isInteger(day) || day < 1 || day > 25) {
  console.error("Usage: pnpm start day <1-25>");
  process.exit(1);
}

const entry = fileURLToPath(
  new URL(
    `../src/day${String(day).padStart(2, "0")}/index.ts`,
    import.meta.url,
  ),
);

if (!existsSync(entry)) {
  console.error(`No solution found at ${entry}`);
  process.exit(1);
}

const { status } = spawnSync(process.execPath, [entry], {
  stdio: "inherit",
});

process.exit(status ?? 1);
