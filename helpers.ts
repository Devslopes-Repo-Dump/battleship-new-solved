// Todo: Make them have to solve this
export const sample = <T>(input: Readonly<T[]>) => {
  const value = Math.random();
  const percentDiff = 1 / input.length;

  for (let i = 0; i < input.length; i++) {
    if (percentDiff * (i + 1) > value) return input[i];
  }
  return input[0];
};

// Todo: Make them have solve this
export const range = (start: number, end: number) => {
  const nums = [];
  for (let i = start; i <= end; i++) {
    nums.push(i);
  }
  return nums;
};

// Todo: Make them have to solve this
export const wait = (resolveAfter: number) =>
  new Promise((resolve) => setTimeout(resolve, resolveAfter));
