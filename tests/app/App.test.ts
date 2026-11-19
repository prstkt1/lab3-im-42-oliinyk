import { App } from "../../src/app/App";
import { MockInput } from "../mocks/MockInput";
import { MockOutput } from "../mocks/MockOutput";

describe("App (комунікаційний шар, з mock'ами)", () => {
  it("читає файл за переданим шляхом і виводить фінальний екран", () => {
    const input = new MockInput("3 2\np.\n..\n#.");
    const output = new MockOutput();

    new App(input, output).run("input.txt");

    expect(input.calls).toEqual(["input.txt"]);
    expect(output.written).toEqual(["..\np.\n#."]);
  });

  it("виводить рівно один раз", () => {
    const output = new MockOutput();
    new App(new MockInput("1 1\np"), output).run("x");
    expect(output.written).toHaveLength(1);
  });

  it("виводить повідомлення про помилку, якщо вхід некоректний", () => {
    const output = new MockOutput();
    new App(new MockInput("not a field"), output).run("bad.txt");
    expect(output.written).toEqual(["Error"]);
  });

  it("виводить повідомлення про помилку, якщо читання файлу впало", () => {
    const output = new MockOutput();
    new App(new MockInput(new Error("ENOENT: secret details")), output).run("missing.txt");
    expect(output.written).toEqual(["Error"]);
  });

  it("не розкриває подробиць про помилку", () => {
    const output = new MockOutput();
    new App(new MockInput(new Error("disk on fire")), output).run("x");
    expect(output.written.join("")).not.toContain("disk on fire");
  });
});
