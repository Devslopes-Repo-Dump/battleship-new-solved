import type { GameBoard } from "./types";
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export const getBoardPrintArray = (gameBoard: GameBoard, debug = false) => {
  let gameBoardPrint: Record<string, string[]> = {};

  for (let i = 0; i < gameBoard.length; i++) {
    gameBoardPrint[letters.charAt(i)] = gameBoard[i].map((cell) => {
      if (cell.hit || debug) {
        if (cell.type === "empty") return debug ? "-" : "❗";
        if (cell.type === "small") return "🟠";
        if (cell.type === "large") return "🔵";
        throw new Error("Should not hit this");
      } else {
        return "-";
      }
    });
  }
  return gameBoardPrint;
};

export const printBoard = (gameBoard: GameBoard, debug = false) => {
  console.table(getBoardPrintArray(gameBoard, debug));
};
