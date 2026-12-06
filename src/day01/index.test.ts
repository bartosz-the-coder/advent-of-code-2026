import { describe, it } from "node:test";
import assert from "node:assert";
import { part1, part2 } from "./index.ts";

const ids = [
  57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43,
  43, 76,
].join("\n");

describe("day01", () => {
  describe("part 1", () => {
    it("multiplies the 3 most frequent ids", () => {
      assert.strictEqual(part1(ids), 186276);
    });
  });

  describe("part 2", () => {
    it("multiplies the 3 least frequent ids", () => {
      assert.strictEqual(part2(ids), 193050);
    });
  });
});
