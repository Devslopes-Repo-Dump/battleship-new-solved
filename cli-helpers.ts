import { createPrompt, createSelection } from "bun-promptx";
import { wait } from "./helpers";

export const welcomeMessage = async () => {
  console.clear();
  console.log("Welcome to Battlship 🚢");
  await wait(3000);
  console.clear();
};

export const getGuess = () => {
  console.log("Make a guess  eg.. A1, B2, etc...");
  console.log("\n\n");
  const result = createPrompt("Guess: ");
  if (!result.value) throw new Error("Could not get guess");
  const [letter, numberText] = result.value!.trim().split("");
  const letterIndex = "ABCDEFG".indexOf(letter);
  const numberIndex = +numberText;
  return [letterIndex, numberIndex];
};

export const getSize = () => {
  console.log("choose a Board Size");
  const sizeResult = createSelection([
    { text: "3x3" },
    { text: "4x4" },
    { text: "5x5" },
    { text: "6x6" },
  ]);
  if (sizeResult.selectedIndex === 0) {
    return 3;
  }
  if (sizeResult.selectedIndex === 1) {
    return 4;
  }
  if (sizeResult.selectedIndex === 2) {
    return 5;
  }
  if (sizeResult.selectedIndex === 3) {
    return 6;
  }
  throw new Error("Invalid Size Selected");
};
