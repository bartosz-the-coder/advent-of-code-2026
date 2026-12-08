# Advent of Code 2026

Solutions in TypeScript, one folder per day under `src/`.

```
scripts/
  start.ts          runner behind `pnpm start day <N>`
src/
  utils.ts          shared helpers (readInput)
  day01/index.ts
  day02/index.ts
  ...
  day25/index.ts
```

## Setup

Requires Node 22.18+ (runs `.ts` files natively, no build step).

```bash
pnpm install
```

## Running a day

Save your puzzle input as `src/dayNN/input.txt` (git-ignored), then:

```bash
pnpm start day 1
```

This runs `src/day01/index.ts` (any day from 1 to 25). You can also run a file directly with `node src/day01/index.ts`.

Each day exports `part1(input)` and `part2(input)` so they can be tested against the example input, and prints both answers when run directly.

## Tests

Each day has an `index.test.ts` next to its solution. New days start with `it.todo` placeholders; fill in the puzzle's example input and expected answer.

```bash
pnpm test
```

## Type checking

```bash
pnpm typecheck
```
