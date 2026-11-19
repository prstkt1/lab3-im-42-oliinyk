import { InputSource } from "../../src/io/interfaces";

export class MockInput implements InputSource {
  readonly calls: string[] = [];

  constructor(private readonly content: string | Error) {}

  read(path: string): string {
    this.calls.push(path);
    if (this.content instanceof Error) throw this.content;
    return this.content;
  }
}
