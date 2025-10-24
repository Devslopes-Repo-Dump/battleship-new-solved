import { getGuess, getSize, welcomeMessage } from "./cli-helpers";
import { buildFullGameBoard, isGameComplete } from "./game-helpers";
import { wait } from "./helpers";
import { youWinText } from "./provided-utilities";
import { printBoard } from "./render";
import type { GameBoard } from "./types";

const gameLoop = async (board: GameBoard) => {
  console.clear();
  printBoard(board);
  const [letterIndex, numberIndex] = getGuess();

  board[letterIndex][numberIndex].hit = true;

  if (isGameComplete(board)) {
    console.clear();
    await wait(1000);
    console.log(youWinText);
    return;
  }
  gameLoop(board);
};

const think = async () => {
  console.clear();
  console.log("Thinking...");
  await wait(1000);
  console.clear();
};

const startGame = async () => {
  welcomeMessage();
  const size = getSize();
  const board = buildFullGameBoard(size);

  await think();

  gameLoop(board);
};

startGame();
