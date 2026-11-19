import { Field } from "./Field";
import { Point } from "./Point";

export class ParseError extends Error {}

function fail(): never {
  throw new ParseError("invalid input");
}

export function parseField(text: string): Field {
  const lines = text.split(/\r?\n/);
  while (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  if (lines.length === 0) fail();

  const header = lines[0].trim().split(/\s+/);
  if (header.length !== 2 || !header.every((s) => /^\d+$/.test(s))) fail();
  const height = Number(header[0]);
  const width = Number(header[1]);
  if (height < 1 || width < 1) fail();

  const rows = lines.slice(1);
  if (rows.length !== height) fail();

  const piece: Point[] = [];
  const landscape: Point[] = [];

  rows.forEach((row, y) => {
    if (row.length !== width) fail();
    for (let x = 0; x < width; x++) {
      const ch = row[x];
      if (ch === "p") piece.push({ x, y });
      else if (ch === "#") landscape.push({ x, y });
      else if (ch !== ".") fail();
    }
  });

  if (piece.length === 0) fail();

  return new Field(width, height, piece, landscape);
}
