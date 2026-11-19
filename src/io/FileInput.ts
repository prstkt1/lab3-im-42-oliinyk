import { readFileSync } from "fs";
import { InputSource } from "./interfaces";

export class FileInput implements InputSource {
  read(path: string): string {
    return readFileSync(path, "utf-8");
  }
}
