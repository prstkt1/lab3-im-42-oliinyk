import { Field } from "./Field";

export function render(field: Field): string {
  const grid: string[][] = Array.from({ length: field.height }, () =>
    Array<string>(field.width).fill("."),
  );
  for (const l of field.landscape) grid[l.y][l.x] = "#";
  for (const p of field.piece) grid[p.y][p.x] = "p";
  return grid.map((row) => row.join("")).join("\n");
}
