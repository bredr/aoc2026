import { expect, test } from "bun:test";
import { part1, part2 } from "./day1";
const rawInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76
`;

const input = rawInput
  .trimEnd()
  .split(/\r?\n/)
  .map((x) => parseInt(x, 10));

test("day 1, part 1", () => {
  expect(part1(input)).toEqual(186276);
});

test("day 1, part 2", () => {
  expect(part2(input)).toEqual(193050);
});
