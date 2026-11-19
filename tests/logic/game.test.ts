import { dropPiece, step } from "../../src/logic/game";
import { parseField } from "../../src/logic/parser";
import { render } from "../../src/logic/render";

const drop = (text: string) => render(dropPiece(parseField(text)));

describe("step", () => {
  it("зсуває фігуру на одну клітинку вниз", () => {
    const f = parseField("3 2\np.\n..\n..");
    const next = step(f);
    expect(next.piece).toEqual([{ x: 0, y: 1 }]);
    expect(next.landscape).toEqual(f.landscape);
  });

  it("повертає те саме поле, якщо фігура на дні", () => {
    const f = parseField("2 2\n..\np.");
    expect(step(f)).toBe(f);
  });

  it("повертає те саме поле, якщо знизу ландшафт", () => {
    const f = parseField("2 2\np.\n#.");
    expect(step(f)).toBe(f);
  });

  it("не мутує початкове поле", () => {
    const f = parseField("3 2\np.\n..\n..");
    step(f);
    expect(f.piece).toEqual([{ x: 0, y: 0 }]);
  });
});

describe("dropPiece", () => {
  it("приклад 1", () => {
    const input = [
      "7 8",
      "..p.....",
      ".ppp....",
      "..p.....",
      "........",
      "...#....",
      "...#...#",
      "#..#####",
    ].join("\n");
    const expected = [
      "........",
      "........",
      "..p.....",
      ".ppp....",
      "..p#....",
      "...#...#",
      "#..#####",
    ].join("\n");
    expect(drop(input)).toBe(expected);
  });

  it("приклад 2", () => {
    const input = ["5 6", "..p...", "##p.##", "##pp##", "##..##", "##..##"].join("\n");
    const expected = ["......", "##..##", "##p.##", "##p.##", "##pp##"].join("\n");
    expect(drop(input)).toBe(expected);
  });

  it("падає до самого дна на порожньому полі", () => {
    expect(drop("4 3\n.p.\n...\n...\n...")).toBe("...\n...\n...\n.p.");
  });

  it("фігура, що вже лежить, не змінюється", () => {
    const text = "2 2\n..\np#";
    expect(drop(text)).toBe("..\np#");
  });

  it("зупиняється на одному пікселі ландшафту", () => {
    expect(drop("4 3\npp.\n...\n#..\n...")).toBe("...\npp.\n#..\n...");
  });

  it("не змінює стан при повторному виклику", () => {
    const f = parseField("5 3\n.p.\n...\n...\n..#\n#.#");
    const once = dropPiece(f);
    expect(dropPiece(once)).toBe(once);
  });
});
