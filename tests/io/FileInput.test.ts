import { mkdtempSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import { FileInput } from "../../src/io/FileInput";

describe("FileInput", () => {
  let dir: string;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "tetris-"));
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it("читає вміст файлу як UTF-8 текст", () => {
    const path = join(dir, "input.txt");
    writeFileSync(path, "1 1\np\n", "utf-8");
    expect(new FileInput().read(path)).toBe("1 1\np\n");
  });

  it("кидає помилку, якщо файлу не існує", () => {
    expect(() => new FileInput().read(join(dir, "missing.txt"))).toThrow();
  });
});
