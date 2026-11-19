import { OutputSink } from "./interfaces";

export class ConsoleOutput implements OutputSink {
  write(text: string): void {
    process.stdout.write(text + "\n");
  }
}
