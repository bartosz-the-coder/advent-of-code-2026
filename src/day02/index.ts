import { readInput } from "../utils.ts";

const PATH_PATTERN = "roygbv";
const COLOR_ORDER: Record<string, number> = {
  r: 6,
  v: 5,
  b: 4,
  g: 3,
  y: 2,
  o: 1,
};

export function part1(input: string): number | string {
  let path = PATH_PATTERN;
  let distance = 0;

  for (const char of input) {
    let index = path.indexOf(char, distance + 1);
    if (index === -1) {
      path += PATH_PATTERN;
    }
    distance = path.indexOf(char, distance + 1);
  }

  return distance;
}

export function part2(input: string): number | string {
  const rearrange = (input: string) =>
    Array.from(input)
      .sort((a, b) => {
        const one = COLOR_ORDER[a];
        const other = COLOR_ORDER[b];
        return Number(other) - Number(one);
      })
      .join("");
  return part1(rearrange(input));
}

if (import.meta.main) {
  const input = readInput(import.meta.url);

  console.log("Part 1:", part1(input));
  console.log("Part 2:", part2(input));
}
