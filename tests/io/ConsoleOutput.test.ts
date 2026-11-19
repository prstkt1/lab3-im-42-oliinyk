import { ConsoleOutput } from "../../src/io/ConsoleOutput";

describe("ConsoleOutput", () => {
  const original = process.stdout.write;
  let chunks: string[];

  beforeEach(() => {
    chunks = [];
    process.stdout.write = ((chunk: string | Uint8Array) => {
      chunks.push(String(chunk));
      return true;
    }) as typeof process.stdout.write;
  });

  afterEach(() => {
    process.stdout.write = original;
  });

  it("пише текст у stdout з переводом рядка", () => {
    new ConsoleOutput().write("hello");
    expect(chunks).toEqual(["hello\n"]);
  });

  it("зберігає багаторядковий текст", () => {
    new ConsoleOutput().write("a\nb");
    expect(chunks.join("")).toBe("a\nb\n");
  });
});
