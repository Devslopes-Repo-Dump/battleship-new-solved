import { range, sample } from "./helpers";
import {
  orientations,
  type GameBoard,
  type Placeholder,
  type Ship,
  type Size,
} from "./types";

export const buildEmptyBoard = (size: Size): GameBoard => {
  return "-"
    .repeat(size)
    .split("")
    .map((_i) => [
      ..."-"
        .repeat(size)
        .split("")
        .map(
          () =>
            ({
              type: "empty",
              hit: false,
            } satisfies Placeholder)
        ),
    ]);
};

export const buildFullGameBoard = (
  size: Size
): GameBoard => {
  const emptyBoard = buildEmptyBoard(size);
  const ships = getCorrectShips(size);

  try {
    for (let ship of ships) {
      const startingX = sample(range(0, size - 1));
      const startingY = sample(range(0, size - 1));
      const orientation = sample(orientations);
      const quantity = ship.size === "small" ? 2 : 3;

      for (let i = 0; i < quantity; i++) {
        if (orientation === "vertical") {
          const existingShip =
            emptyBoard[startingY + i][startingX];
          if (existingShip.type !== "empty")
            throw new Error();
          emptyBoard[startingY + i][startingX] = {
            type: ship.size,
            id: ship.id,
            hit: false,
          };
        } else {
          const existingShip =
            emptyBoard[startingY][startingX + i];
          if (existingShip.type !== "empty")
            throw new Error();
          emptyBoard[startingY][startingX + i] = {
            type: ship.size,
            id: ship.id,
            hit: false,
          };
        }
      }
    }
    return emptyBoard;
  } catch (e) {
    return buildFullGameBoard(size);
  }
};

const getCorrectShips = (
  size: Size
): { id: number; size: "small" | "large" }[] => {
  switch (size) {
    case 3:
      return [
        { id: 1, size: "small" },
        { id: 1, size: "small" },
      ];
    case 4:
      return [
        { id: 1, size: "small" },
        { id: 2, size: "large" },
      ];
    case 5:
      return [
        { id: 1, size: "small" },
        { id: 2, size: "small" },
        { id: 3, size: "large" },
      ];
    case 6:
      return [
        { id: 1, size: "small" },
        { id: 2, size: "small" },
        { id: 3, size: "large" },
        { id: 4, size: "large" },
      ];

    default:
      throw new Error(
        "Invalid size, please use 3 | 4 | 5 | 6"
      );
  }
};

export const isGameComplete = (board: GameBoard) => {
  const size = board.length as Size;
  const correctShips = getCorrectShips(size);

  const allShipsInBoard = board
    .flat()
    .filter((cell) => cell.type !== "empty") as Ship[];

  const countWinningShipsOfId = (
    ships: Ship[],
    id: number
  ) =>
    ships.reduce(
      (acc, ship) =>
        ship.id === id && ship.hit ? acc + 1 : acc,
      0
    );

  return correctShips.every((ship) => {
    if (ship.size === "small") {
      return (
        countWinningShipsOfId(allShipsInBoard, ship.id) ===
        2
      );
    } else {
      return (
        countWinningShipsOfId(allShipsInBoard, ship.id) ===
        3
      );
    }
  });
};
