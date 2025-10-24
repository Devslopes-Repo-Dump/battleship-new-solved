export const orientations = ["horizontal", "vertical"] as const;
export type Size = 3 | 4 | 5 | 6;
export type Placeholder = {
  type: "empty";
  hit: boolean;
};

export type ShipType = "small" | "large";

export type Ship = {
  type: ShipType;
  id: number;
  hit: boolean;
};

export type Cell = Ship | Placeholder;

export type GameBoard = Cell[][];
