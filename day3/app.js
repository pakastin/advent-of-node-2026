import { readFile } from "node:fs/promises";

const map = (await readFile("./data.txt", "utf8")).split("\n");

const treeLookup = {};

for (let y = 0; y < map.length; y++) {
  for (let x = 0; x < map[y].length; x++) {
    const char = map[y][x];
    if (char === "#") {
      treeLookup[y] || (treeLookup[y] = {});
      treeLookup[y][x] = true;
    }
  }
}

const trees = [];

for (const y in treeLookup) {
  for (const x in treeLookup[y]) {
    trees.push([x, y]);
  }
}
const results = [];
for (let i = 0; i < trees.length - 1; i++) {
  for (let j = i + 1; j < trees.length; j++) {
    const [x1, y1] = trees[i];
    const [x2, y2] = trees[j];

    if (x1 === x2 || y1 === y2) {
      continue;
    }

    if (Math.abs(x2 - x1) !== Math.abs(y2 - y1)) {
      continue;
    }

    if (treeLookup[y1]?.[x2] && treeLookup[y2]?.[x1]) {
      results.push([
        [x1, y1],
        [x2, y1],
        [x1, y2],
        [x2, y2],
      ]);
    }
  }
}

console.log("part 1", results.length / 2);
