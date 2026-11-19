import { Field } from "./Field";

export function step(field: Field): Field {
  const moved = field.piece.map((p) => ({ x: p.x, y: p.y + 1 }));
  const blocked = moved.some(
    (p) =>
      p.y >= field.height ||
      field.landscape.some((l) => l.x === p.x && l.y === p.y),
  );
  return blocked ? field : field.withPiece(moved);
}

export function dropPiece(field: Field): Field {
  let current = field;
  for (;;) {
    const next = step(current);
    if (next === current) return current;
    current = next;
  }
}
