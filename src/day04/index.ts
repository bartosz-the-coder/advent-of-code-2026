import { readInput } from "../utils.ts";

const parseInput = (input: string) => {
  return;
};

function isValid(barcode: string, p: number): boolean {
  const any = "?";
  let notebook: string[] = new Array(p);
  for (let i = 0; i < barcode.length; i++) {
    const instruction = barcode[i];

    if (instruction === undefined) {
      throw new Error("Instruction is undefined");
    }

    if (instruction == any) {
      continue;
    }

    notebook[i % p] ??= instruction;

    if (notebook[i % p] !== instruction) {
      return false;
    }
  }

  return true;
}

function getMinCost(barcode: string): number {
  let p = 1;
  while (!isValid(barcode, p)) {
    p++;
  }
  return p;
}
export function part1(input: string): number | string {
  const barcodes = input.split("\n");
  return barcodes.reduce((acc, barcode) => acc + getMinCost(barcode), 0);
}

export function part2(input: string): number | string {
  const barcodes = input.replaceAll("\n", "");
  return getMinCost(barcodes);
}

if (import.meta.main) {
  const input = readInput(import.meta.url);

  console.log("Part 1:", part1(input));
  console.log("Part 2:", part2(input));
}
