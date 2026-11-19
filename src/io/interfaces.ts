export interface InputSource {
  read(path: string): string;
}

export interface OutputSink {
  write(text: string): void;
}
