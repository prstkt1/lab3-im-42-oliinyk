import { App } from "./app/App";
import { ConsoleOutput } from "./io/ConsoleOutput";
import { FileInput } from "./io/FileInput";

const path = process.argv[2];
new App(new FileInput(), new ConsoleOutput()).run(path);
