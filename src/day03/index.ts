import { readInput } from "../utils.ts";

const TREE = "#";

const parseGrid = (input: string) =>
  input
    .split("\n")
    .filter((line) => line)
    .map((line) => line.trim().split(""));

const isTree = (char: string | undefined) => char === TREE;

function getCorners(
  grid: string[][],
  topLeftX: number,
  topLeftY: number,
  vector: [number, number],
) {
  const [x, y] = vector;
  const [rotatedX, rotatedY] = [-y, x] as const; // by 90 degrees

  return (
    [
      [topLeftX, topLeftY],
      [topLeftX + x, topLeftY + y],
      [topLeftX + x + rotatedX, topLeftY + y + rotatedY],
      [topLeftX + rotatedX, topLeftY + rotatedY],
    ] as const
  ).map(([row, col]) => grid[row]?.[col]);
}

export function getVectors(
  maxX: number,
  maxY: number = maxX,
): [number, number][] {
  const vectors: [number, number][] = [];

  for (let x = 1; x <= maxX; x++) {
    for (let y = 0; y <= maxY; y++) {
      vectors.push([x, y]);
    }
  }

  return vectors;
}

const scanSqures = (grid: string[][], topLeftX: number, topLeftY: number) => {
  const maxSizeX = grid.length - topLeftX - 1;
  const maxSizeY = grid[topLeftX]!.length - topLeftY - 1;
  let size = Math.min(maxSizeX, maxSizeY);
  let foundCount = 0;

  while (size > 0) {
    const corners = getCorners(grid, topLeftX, topLeftY, [size, 0]);

    if (corners.every(isTree)) {
      foundCount++;
    }
    size--;
  }
  return foundCount;
};

const scanSqures2 = (grid: string[][], topLeftX: number, topLeftY: number) => {
  const maxX = grid.length - topLeftX;
  const maxY = grid[topLeftX]!.length - topLeftY;

  return getVectors(maxX, maxY)
    .map((vector) => getCorners(grid, topLeftX, topLeftY, vector))
    .filter((corners) => corners.every(isTree)).length;
};

export function part1(input: string): number | string {
  const grid = parseGrid(input);
  const minSquareSize = 1;
  let squareCount = 0;
  for (let x = 0; x < grid.length - minSquareSize; x++) {
    const column = grid[x];
    if (!column) {
      continue;
    }
    for (let y = 0; y < column.length - minSquareSize; y++) {
      if (isTree(column[y])) {
        squareCount += scanSqures(grid, x, y);
      }
    }
  }
  return squareCount;
}

export function part2(input: string): number | string {
  const grid = parseGrid(input);
  const minSquareSize = 1;
  let squareCount = 0;

  for (let x = 0; x < grid.length - minSquareSize; x++) {
    const column = grid[x];

    if (!column) {
      continue;
    }

    for (let y = 0; y < column.length - minSquareSize; y++) {
      if (isTree(column[y])) {
        squareCount += scanSqures2(grid, x, y);
      }
    }
  }
  return squareCount;
}

if (import.meta.main) {
  const input = readInput(import.meta.url);

  console.log("Part 1:", part1(input));
  console.log("Part 2:", part2(input));
}
