import { describe, expect, it } from "bun:test";
import { getBoardPrintArray } from "./render";
import type { GameBoard } from "./types";

const buildStartGameBoard = (): GameBoard => [
  [
    { type: "small", id: 1, hit: false }, // Represents position A0
    { type: "empty", hit: false }, // Represents position A1
    { type: "large", hit: false, id: 2 }, // Represents position A2
  ],
  [
    { type: "small", id: 1, hit: false }, // Represents position B0
    { type: "empty", hit: false }, // Represents position B1
    { type: "large", hit: false, id: 2 }, // Represents position B2
  ],
  [
    { type: "small", id: 1, hit: false }, // Represents position C0
    { type: "empty", hit: false }, // Represents position C1
    { type: "large", hit: false, id: 2 }, // Represents position C2
  ],
];
describe("getBoardPrintArray", () => {
  it("Should work when nothing is hit", () => {
    const board: GameBoard = buildStartGameBoard();

    expect(getBoardPrintArray(board)).toEqual({
      A: ["-", "-", "-"],
      B: ["-", "-", "-"],
      C: ["-", "-", "-"],
    });
  });

  it("User only hits A2", () => {
    const board: GameBoard = buildStartGameBoard();
    board[0][1].hit = true;

    expect(getBoardPrintArray(board)).toEqual({
      A: ["-", "❗", "-"],
      B: ["-", "-", "-"],
      C: ["-", "-", "-"],
    });
  });

  it("User only hits A1", () => {
    const board: GameBoard = buildStartGameBoard();
    board[0][0].hit = true;

    expect(getBoardPrintArray(board)).toEqual({
      A: ["🟠", "-", "-"],
      B: ["-", "-", "-"],
      C: ["-", "-", "-"],
    });
  });

  it("User hits ship 1", () => {
    const board: GameBoard = buildStartGameBoard();
    board[0][0].hit = true;
    board[1][0].hit = true;

    expect(getBoardPrintArray(board)).toEqual({
      A: ["🟠", "-", "-"],
      B: ["🟠", "-", "-"],
      C: ["-", "-", "-"],
    });
  });

  it("User hits ship 2", () => {
    const board: GameBoard = buildStartGameBoard();
    board[0][2].hit = true;
    board[1][2].hit = true;
    board[2][2].hit = true;

    expect(getBoardPrintArray(board)).toEqual({
      A: ["-", "-", "🔵"],
      B: ["-", "-", "🔵"],
      C: ["-", "-", "🔵"],
    });
  });
});
