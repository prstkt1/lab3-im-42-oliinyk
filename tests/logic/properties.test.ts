import * as fc from "fast-check";
import { Field } from "../../src/logic/Field";
import { dropPiece } from "../../src/logic/game";
import { Point } from "../../src/logic/Point";


const fieldArb: fc.Arbitrary<Field> = fc
  .tuple(fc.integer({ min: 1, max: 8 }), fc.integer({ min: 1, max: 8 }))
  .chain(([width, height]) =>
    fc
      .array(fc.constantFrom(".", "p", "#"), {
        minLength: width * height,
        maxLength: width * height,
      })
      .filter((cells) => cells.includes("p"))
      .map((cells) => {
        const piece: Point[] = [];
        const landscape: Point[] = [];
        cells.forEach((c, i) => {
          const p = { x: i % width, y: Math.floor(i / width) };
          if (c === "p") piece.push(p);
          if (c === "#") landscape.push(p);
        });
        return new Field(width, height, piece, landscape);
      }),
  );

describe("dropPiece (property-based)", () => {
  it("зберігає кількість пікселів фігури", () => {
    fc.assert(
      fc.property(fieldArb, (f) => dropPiece(f).piece.length === f.piece.length),
    );
  });

  it("не змінює ландшафт і розміри", () => {
    fc.assert(
      fc.property(fieldArb, (f) => {
        const r = dropPiece(f);
        return r.landscape === f.landscape && r.width === f.width && r.height === f.height;
      }),
    );
  });

  it("є ідемпотентною", () => {
    fc.assert(
      fc.property(fieldArb, (f) => {
        const once = dropPiece(f);
        return dropPiece(once) === once;
      }),
    );
  });

  it("зсуває всі пікселі фігури на однакове число рядків, а x не змінюється", () => {
    fc.assert(
      fc.property(fieldArb, (f) => {
        const r = dropPiece(f);
        const dy = r.piece[0].y - f.piece[0].y;
        return (
          dy >= 0 &&
          r.piece.every((p, i) => p.x === f.piece[i].x && p.y - f.piece[i].y === dy)
        );
      }),
    );
  });
});
