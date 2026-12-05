import fs from "node:fs";

const fn = (
  x: number[],
  start?: number | undefined,
  end?: number | undefined,
): number =>
  Object.entries<number>(
    x.reduce(
      (aa, a) => ({ ...aa, [a]: (aa[a] ?? 0) + 1 }),
      {} as { [k: number]: number },
    ),
  )
    .sort((a, b) => b[1] - a[1])
    .slice(start, end)
    .reduce((aa, a) => aa * (a[0] as unknown as number), 1);

export const part1 = (x: number[]): number => fn(x, 0, 3);

export const part2 = (x: number[]): number => fn(x, -3);

if (import.meta.path === Bun.main) {
  const input = fs
    .readFileSync("./inputs/day1.txt", "utf8")
    .trimEnd()
    .split(/\r?\n/)
    .map((x) => parseInt(x, 10));
  console.log("part 1: ", part1(input));
  console.log("part 2: ", part2(input));
}
