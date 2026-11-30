import { readInput } from "../utils";

const input = await readInput("./5/input.txt");
const ids_input = await readInput("./5/ids.txt");
// const input = await readInput("./5/test.txt");
// const ids = await readInput("./5/test-ids.txt");

const ranges = input.split("\n").map((r) => r.split("-").map(Number));
const ids = ids_input.split("\n").map(Number);

function isInRange(low: number, high: number, num: number) {
  return num >= low && num <= high;
}

function isFresh(num: number) {
  for (let i = 0; i < ranges.length; i++) {
    if (isInRange(ranges[i][0], ranges[i][1], num)) return true;
  }
  return false;
}

function pt1() {
  const freshMap = ids.map((id) => isFresh(id));

  console.log("Fresh Count: ", freshMap.filter((f) => f == true).length);
}

const freshIds = {};

function pt2() {
  for (let i = 0; i < ranges.length; i++) {
    const r = ranges[i];
    for (let n = r[0]; n <= r[1]; n++) {
      freshIds[n] = n;
    }
  }

  console.log("Total IDs: ", Object.keys(freshIds).length);
}

function reduceRanges(sr: number[][]) {
  const nr: number[][] = [[sr[0][0], sr[0][1]]];
  for (let i = 1; i < sr.length; i++) {
    const r = [...sr[i]];

    let newRange = true;
    for (let j = 0; j < nr.length; j++) {
      // if low is in range
      const low = isInRange(nr[j][0], nr[j][1], r[0]);
      const high = isInRange(nr[j][0], nr[j][1], r[1]);

      if (low && high) {
        newRange = false;
        break;
      }
      // 516646968075993-520680231223961
      // 514438413362009-516646968075991

      // expand high range to new num
      if (low && !high) {
        nr[j][1] = r[0];
        newRange = false;
        break;
      }

      // expand low range to new num
      if (!low && high) {
        nr[j][0] = r[0];
        newRange = false;
        break;
      }
    }
    if (newRange) nr.push([r[0], r[1]]);
  }

  return nr;
}

function pt2_fast() {
  // rebuild the ranges
  const n1 = reduceRanges(ranges);
  const n2 = reduceRanges(n1);
  const n3 = reduceRanges(n2);

  console.log(ranges.length, n1.length, n2.length, n3.length);

  const total = n3
    .map((r) => r[1] - r[0] + 1)
    .reduce((acc, n) => (acc += n), 0);

  console.log("Total IDs:", total);
}

pt1();
// pt2();
pt2_fast();
