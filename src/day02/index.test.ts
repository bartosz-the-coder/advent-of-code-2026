import { describe, it } from "node:test";
import assert from "node:assert";
import { part2 } from "./index.ts";

describe("day02", () => {
  describe("part 2", () => {
    it("should return 33 for vrvbvg", () => {
      assert.strictEqual(part2("vrvbvg"), 33);
    });
    it("should return 55 for groovyyoyo", () => {
      assert.strictEqual(part2("groovyyoyo"), 55);
    });

    it("should return 103 for roygbvroygbvroygbv", () => {
      assert.strictEqual(part2("roygbvroygbvroygbv"), 103);
    });
  });
});
