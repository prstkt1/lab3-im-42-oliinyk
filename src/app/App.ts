import { InputSource, OutputSink } from "../io/interfaces";
import { dropPiece } from "../logic/game";
import { parseField } from "../logic/parser";
import { render } from "../logic/render";

export class App {
  static readonly ERROR_MESSAGE = "Error";

  constructor(
    private readonly input: InputSource,
    private readonly output: OutputSink,
  ) {}

  run(path: string): void {
    let result: string;
    try {
      const field = parseField(this.input.read(path));
      result = render(dropPiece(field));
    } catch {
      result = App.ERROR_MESSAGE;
    }
    this.output.write(result);
  }
}
