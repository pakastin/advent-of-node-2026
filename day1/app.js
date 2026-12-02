import { readFile } from "node:fs/promises";

const data = await readFile("./data.txt", "utf8");

const lookup = {};

for (const value of data.split("\n")) {
  lookup[value] || (lookup[value] = 0);
  lookup[value]++;
}

const topValues = Object.entries(lookup);
  .sort((a, b) => {
    return b[1] - a[1];
  })
  .slice(0, 3)
  .map((val) => val[0]);

const result = topValues.reduce((result, val) => {
  return result ? result * val : val;
});

console.log("part 1", result);

const bottomValues = Object.entries(lookup)
  .sort((a, b) => {
    return a[1] - b[1];
  })
  .slice(0, 3)
  .map((val) => val[0]);

const result2 = bottomValues.reduce((result, val) => {
  return result ? result * val : val;
});

console.log("part 2", result2);
