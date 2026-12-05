import fs from "node:fs";

export const parseInput = (input: string): Array<[number, number]> =>
  input
    .split("\n")
    .flatMap((x, ix) =>
      x
        .split("")
        .reduce<Array<[number, number]>>(
          (xx, c, iy) => (c === "#" ? [...xx, [ix, iy]] : xx),
          [],
        ),
    );

export const part1 = (input: Array<[number, number]>): number =>
  input.reduce(
    (aa, [ix, iy]) =>
      aa +
      input
        .filter(([jx, jy]) => jx === ix && jy > iy)
        .filter(([_, jy]) => {
          const dy = jy - iy;
          // do other corners exist?
          return (
            input.findIndex(([x, y]) => x === ix + dy && y === iy) > -1 &&
            input.findIndex(([x, y]) => x === ix + dy && y === iy + dy) > -1
          );
        }).length,
    0,
  );

export const part2 = (input: Array<[number, number]>): number => {
  const lookup = new Set(input.map((x) => JSON.stringify(x)));
  return input.reduce(
    (aa, [ix, iy]) =>
      aa +
      input
        .filter(([jx, jy]) => jx >= ix && jy > iy && !(ix === jx && iy === jy))
        .filter(([jx, jy]) => {
          const dx = jx - ix;
          const dy = jy - iy;
          // do other corners exist?
          return (
            lookup.has(JSON.stringify([ix + dx - dy, iy + dy + dx])) &&
            lookup.has(JSON.stringify([ix - dy, iy + dx]))
          );
        }).length,
    0,
  );
};

if (import.meta.path === Bun.main) {
  const input = parseInput(fs.readFileSync("./inputs/day3.txt", "utf8"));
  console.log("part 1: ", part1(input));
  console.log("part 2: ", part2(input));
}
