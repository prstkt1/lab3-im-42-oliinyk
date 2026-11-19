import { OutputSink } from "../../src/io/interfaces";

export class MockOutput implements OutputSink {
  readonly written: string[] = [];

  write(text: string): void {
    this.written.push(text);
  }
}
