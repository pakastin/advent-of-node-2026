import { readFile } from "node:fs/promises";

const data = (await readFile("./data.txt", "utf8")).split("\n");

const part1 = checkData(data);
console.log("part 1", part1);

const part2 = checkData([data.join("").trim()]);
console.log("part 2", part2);

function checkData(data) {
  let result = 0;

  for (const line of data) {
    for (let i = 1; i <= line.length; i++) {
      if (checkLine(line, i)) {
        result += i;
        break;
      }
      continue;
    }
  }
  return result;
}

function checkLine(word, len) {
  const groups = [];

  for (let i = 0; i < word.length; i++) {
    const remainder = i % len;
    groups[remainder] || (groups[remainder] = []);
    if (word[i] !== "?") {
      groups[remainder].push(word[i]);
    }
  }
  for (const group of groups) {
    for (let i = 1; i < group.length; i++) {
      if (group[i] !== group[0]) {
        return false;
      }
    }
  }
  return true;
}
