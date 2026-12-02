import { readFile } from "node:fs/promises";

const indexes = "roygbv".split("").reduce((result, char, i) => {
  result[char] = i;
  return result;
}, {});

const data = await readFile("./data.txt", "utf8");

let traverse = 0;
let distance = 0;

for (let i = 0; i < data.length; i++) {
  const char = data[i];
  const currentGroup = Math.floor(traverse / 6);
  let targetIndex = currentGroup * 6 + indexes[char];
  if (targetIndex <= traverse) {
    targetIndex += 6;
  }
  distance += targetIndex - traverse;
  traverse = targetIndex;
}

console.log(distance);
