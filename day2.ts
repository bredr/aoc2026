import { group } from "node:console";
import fs from "node:fs";
const input = fs.readFileSync("./inputs/day2.txt", "utf8").trimEnd();

const positions: { [k: string]: number } = "roygbv"
  .split("")
  .reduce((aa, a, i) => ({ ...aa, [a]: i }), {});

const lookup = (from: string, to: string): number => {
  const fromP = positions[from] ?? 0;
  const toP = positions[to] ?? 0;
  return fromP < toP ? toP - fromP : 6 + toP - fromP;
};

export const part1 = (input: string): number =>
  input.split("").reduce(
    ({ current, distance }, to) => ({
      current: to,
      distance: distance + lookup(current, to),
    }),
    { current: "r", distance: 0 },
  ).distance;

export const part2 = (input: string): number => {
  const grouped = input
    .split("")
    .reduce(
      (aa: { [k: string]: number }, a) => ({ ...aa, [a]: (aa[a] ?? 0) + 1 }),
      {},
    );
  const orderedInput = ["r", "v", "b", "g", "y", "o"]
    .flatMap((x) => (x in grouped ? Array(grouped[x]).fill(x) : []))
    .join("");
  return part1(orderedInput);
};

if (import.meta.path === Bun.main) {
  console.log("part 1: ", part1(input));
  console.log("part 2: ", part2(input));
}
