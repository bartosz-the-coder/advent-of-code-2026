import { readInput } from "../utils.ts";

const parseIds = (input: string) => input.split("\n").map(Number);

const groupByFrequency = (ids: number[]) =>
  ids.reduce((acc, num) => {
    if (acc.has(num)) acc.set(num, acc.get(num)! + 1);
    else acc.set(num, 1);
    return acc;
  }, new Map<number, number>());

export function part1(input: string): number | string {
  const numbers = parseIds(input);
  const groups = groupByFrequency(numbers);

  return Array.from(groups.entries())
    .sort(([, a], [, b]) => b - a) // sort by frequency descending
    .slice(0, 3) // get top 3
    .reduce((acc, [num]) => acc * num, 1); // multiply the numbers
}

export function part2(input: string): number | string {
  const numbers = parseIds(input);
  const groups = groupByFrequency(numbers);

  return Array.from(groups.entries())
    .sort(([, a], [, b]) => a - b) // sort by frequency ascending
    .slice(0, 3) // get top 3
    .reduce((acc, [num]) => acc * num, 1); // multiply the numbers
}

if (import.meta.main) {
  const input = readInput(import.meta.url);

  console.log("Part 1:", part1(input));
  console.log("Part 2:", part2(input));
}
