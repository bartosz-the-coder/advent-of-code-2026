import { describe, it } from "node:test";
import assert from "node:assert";
import { part1, part2, getVectors } from "./index.ts";

describe("day03", () => {
  describe("part 1", () => {
    it("should find 5 squares", () => {
      const sut = part1(
        `#.#.#
        .....
        #.#.#
        ..... 
        #.#.#`,
      );
      assert.equal(sut, 5);
    });

    it("should find 30 squares", () => {
      const sut = part1(`
        #####
        #####
        #####
        #####
        #####`);
      assert.equal(sut, 30);
    });

    it("should find 2 squares", () => {
      const sut = part1(`
      #...#..
      .......
      ..#...#
      .......
      #...#..
      .......
      ..#...#`);
      assert.equal(sut, 2);
    });
  });

  describe("part 2", () => {
    it("should find 5 squares", () => {
      const sut = part1(
        `#.#.#
        .....
        #.#.#
        ..... 
        #.#.#`,
      );
      assert.equal(sut, 5);
    });

    it("should find 1 squares", () => {
      const sut = part2(`
        ..#..
        .....
        #...#
        .....
        ..#..`);
      assert.equal(sut, 1);
    });

    it("should find 1 squares", () => {
      const sut = part2(`
        .#...
        ....#
        .....
        #....
        ...#.`);
      assert.equal(sut, 1);
    });

    it("should find 196 squares", () => {
      const sut = part2(`
        #######
        #######
        #######
        #######
        #######
        #######
        #######`);
      assert.equal(sut, 196);
    });
  });
});
