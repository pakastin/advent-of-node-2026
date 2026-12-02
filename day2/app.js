import { readFile } from "node:fs/promises";

const chars = "roygbv";
const indexes = chars.split("").reduce((result, char, i) => {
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

console.log("part 1", distance);

const availableCharIndex = {};

for (let i = 0; i < data.length; i++) {
  const char = data[i];
  availableCharIndex[char] || (availableCharIndex[char] = 0);
  availableCharIndex[char]++;
}

distance = 0;
traverse = 0;

for (let i = 0; i < data.length; i++) {
  for (let j = 0; j < 6; j++) {
    const checkIndex = (traverse - j + 6) % 6;
    const checkChar = chars[checkIndex];
    const available = availableCharIndex[checkChar];
    if (available) {
      availableCharIndex[checkChar]--;
      distance += 6 - j;
      traverse = checkIndex;
      break;
    }
  }
}

console.log("part 2", distance);
