import { readInput } from "../utils.ts";

const TREE = "#";
const EMPTY = ".";

const parseGrid = (input: string) =>
  input
    .split("\n")
    .filter((line) => line)
    .map((line) => line.trim().split(""));

const isTree = (char: string | undefined) => char === TREE;

const scanRect = (grid: string[][], leftTopX: number, leftTopY: number) => {
  const maxSizeX = Math.min(0, grid.length - leftTopX) - 1;
  const maxSizeY = Math.min(0, grid[leftTopX]!.length - leftTopY) - 1;
  let size = Math.min(maxSizeX, maxSizeY);
  let foundCount = 0;

  while (size > 0) {
    const corners = [
      grid[leftTopX]![leftTopY],
      grid[leftTopX + size]![leftTopY],
      grid[leftTopX + size]![leftTopY + size],
      grid[leftTopX]![leftTopY + size],
    ];

    if (corners.every(isTree)) {
      foundCount++;
    }
    size--;
  }
  return foundCount;
};

export function part1(input: string): number | string {
  const grid = parseGrid(input);
  const minSquareSize = 1;
  let rectCount = 0;
  for (let x = 0; x < grid.length - minSquareSize; x++) {
    const column = grid[x];
    if (!column) {
      continue;
    }
    for (let y = 0; y < column.length - minSquareSize; y++) {
      rectCount += scanRect(grid, x, y);
    }
  }
  return rectCount;
}

export function part2(input: string): number | string {
  return 0;
}

if (import.meta.main) {
  const input = readInput(import.meta.url);

  console.log("Part 1:", part1(input));
  console.log("Part 2:", part2(input));
}
