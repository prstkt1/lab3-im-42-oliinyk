import { Point } from "./Point";

export class Field {
  constructor(
    readonly width: number,
    readonly height: number,
    readonly piece: readonly Point[],
    readonly landscape: readonly Point[],
  ) {}

  withPiece(piece: readonly Point[]): Field {
    return new Field(this.width, this.height, piece, this.landscape);
  }
}
