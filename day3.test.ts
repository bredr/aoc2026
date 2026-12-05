import { test, expect } from "bun:test";
import { parseInput, part1, part2 } from "./day3";

test("parseInput", () => {
  expect(
    parseInput(`#...#
.....
.....
.....
#...#`),
  ).toEqual([
    [0, 0],
    [0, 4],
    [4, 0],
    [4, 4],
  ]);
});

test("day2, part1", () => {
  expect(
    part1(
      parseInput(`#...#
.....
.....
.....
#...#`),
    ),
  ).toEqual(1);

  expect(
    part1(
      parseInput(`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`),
    ),
  ).toEqual(2);
});

test("day2, part2", () => {
  expect(
    part2(
      parseInput(`#...#
.....
.....
.....
#...#`),
    ),
  ).toEqual(1);

  expect(
    part2(
      parseInput(`..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`),
    ),
  ).toEqual(6);
  expect(
    part2(
      parseInput(`#######
#######
#######
#######
#######
#######
#######`),
    ),
  ).toEqual(196);
});
