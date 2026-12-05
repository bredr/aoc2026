import { part1, part2 } from "./day2";
import { expect, test } from "bun:test";

test("day 2, part 1", () => {
  expect(part1("roygbv")).toEqual(11);
  expect(part1("vbgyor")).toEqual(30);
  expect(part1("vvvvvv")).toEqual(35);
});

test("day 2, part 2", () => {
  expect(part2("rybryb")).toEqual(32);
  expect(part2("vrvbvg")).toEqual(33);
  expect(part2("groovyyoyo")).toEqual(55);
  expect(part2("roygbvroygbvroygbv")).toEqual(103);
});
