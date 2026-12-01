import { readInput } from "../utils";

const input = await readInput("./9/input.txt");
// const input = await readInput("./9/test.txt");

const points = input
  .split("\n")
  .filter((p) => !!p)
  .map((p) => p.split(",").map(Number));

const length = points.length;

// x, y // green[x][y]
const green = {};
// prefill green lines
for (let i = 0; i < length; i++) {
  const fp = points[i];
  // for (let j = 0; j < length; j++) {
  //   if (i == j) continue;
  //   const sp = points[j];
  //   const area = getArea(fp, sp);
  //   if (area > maxArea) maxArea = area;
  // }
}

// const minx = sortedXPoints[0][0];
// const maxx = sortedXPoints[sortedXPoints.length - 1][0];
// const miny = sortedYPoints[0][1];
// const maxy = sortedYPoints[sortedYPoints.length - 1][1];
// console.log(minx, miny, maxx, maxy); // 1668 1513 98308 98434

function getArea([x1, y1], [x2, y2]) {
  const w = Math.abs(x1 - x2) + 1;
  const h = Math.abs(y1 - y2) + 1;
  return w * h;
}

let maxArea = 0;

for (let i = 0; i < length; i++) {
  const fp = points[i];
  for (let j = 0; j < length; j++) {
    if (i == j) continue;
    const sp = points[j];
    const area = getArea(fp, sp);
    if (area > maxArea) maxArea = area;
  }
}

// console.log(sortedXPoints);
console.log("Max Area", maxArea);
