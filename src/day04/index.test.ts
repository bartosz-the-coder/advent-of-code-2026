import { describe, it } from "node:test";
import assert from "node:assert";
import { part1, part2 } from "./index.ts";

const examples = [
  { name: "fully legible", barcode: "rgbrgbrgbr", expected: 3 },
  { name: "one illegible colour", barcode: "?rv", expected: 2 },
  { name: "mixed, easier", barcode: "o??v???y", expected: 5 },
  { name: "mixed, harder", barcode: "??bg?v??", expected: 4 },
  { name: "single known colour", barcode: "??b?????", expected: 1 },
  { name: "fully illegible", barcode: "???", expected: 1 },
];

const example = examples.map(({ barcode }) => barcode).join("\n");

describe("day04", () => {
  describe("part 1", () => {
    for (const { name, barcode, expected } of examples) {
      it(
        `returns ${expected} for ${barcode} (${name})`,
        {
          skip: false,
        },
        () => {
          assert.strictEqual(part1(barcode), expected);
        },
      );
    }

    it("returns 16 for the example", () => {
      assert.strictEqual(part1(example), 16);
    });
  });

  describe("part 2", () => {
    it.todo("solves the example", () => {
      assert.strictEqual(part2(example), 0);
    });
  });
});
