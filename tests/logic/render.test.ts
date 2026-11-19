import { Field } from "../../src/logic/Field";
import { parseField } from "../../src/logic/parser";
import { render } from "../../src/logic/render";

describe("render", () => {
  it("малює порожнє поле з однією фігурою та ландшафтом", () => {
    const f = new Field(3, 2, [{ x: 1, y: 0 }], [{ x: 0, y: 1 }, { x: 2, y: 1 }]);
    expect(render(f)).toBe(".p.\n#.#");
  });

  it("render(parse(text)) повертає початковий текст", () => {
    const body = "p..\n.#.\n###";
    expect(render(parseField("3 3\n" + body))).toBe(body);
  });
});
