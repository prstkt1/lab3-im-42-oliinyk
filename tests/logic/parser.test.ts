import { parseField, ParseError } from "../../src/logic/parser";

describe("parseField", () => {
  it("розбирає розміри, фігуру і ландшафт", () => {
    const f = parseField("3 4\n.p..\n.p#.\n####\n");
    expect(f.height).toBe(3);
    expect(f.width).toBe(4);
    expect(f.piece).toEqual([
      { x: 1, y: 0 },
      { x: 1, y: 1 },
    ]);
    expect(f.landscape).toEqual([
      { x: 2, y: 1 },
      { x: 0, y: 2 },
      { x: 1, y: 2 },
      { x: 2, y: 2 },
      { x: 3, y: 2 },
    ]);
  });

  it("перше число - висота, друге - ширина", () => {
    const f = parseField("2 3\np..\n...");
    expect(f.height).toBe(2);
    expect(f.width).toBe(3);
  });

  it("підтримує CRLF і відсутність завершального переводу рядка", () => {
    const f = parseField("2 2\r\np.\r\n##");
    expect(f.piece).toEqual([{ x: 0, y: 0 }]);
    expect(f.landscape).toHaveLength(2);
  });

  const invalid: [string, string][] = [
    ["порожній файл", ""],
    ["немає заголовка розмірів", "p.\n.."],
    ["розмір не число", "a b\np."],
    ["від'ємний розмір", "-1 2\np."],
    ["нульовий розмір", "0 2\n"],
    ["три числа в заголовку", "1 2 3\np."],
    ["менше рядків, ніж висота", "3 2\np.\n.."],
    ["більше рядків, ніж висота", "1 2\np.\n.."],
    ["рядок коротший за ширину", "2 3\np..\n.."],
    ["рядок довший за ширину", "2 2\np..\n.."],
    ["сторонній символ", "2 2\np.\n.x"],
    ["немає фігури", "2 2\n..\n##"],
  ];

  it.each(invalid)("кидає ParseError: %s", (_name, text) => {
    expect(() => parseField(text)).toThrow(ParseError);
  });
});
