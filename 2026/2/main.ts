import { readInput } from "../utils";

const input = (await readInput("./2/input.txt")).trim().split('') as D[];

// const dis = ['r', 'o', 'y', 'g', 'b', 'v'];
const d = {
  'r': 0, 'o': 1, 'y': 2, 'g': 3, 'b': 4, 'v': 5
}
type D = keyof typeof d;

function getDist(idx: number, next: D): number {
  const s = idx;
  const e = d[next];

  let dist = e - s;
  if (e < s) dist += 6;

  if (e === s) return 6;

  return dist;
}

// const test1 = 'vvvvvv'.split('') as D[];

function getTotal(dr: D[]) {
  let currIdx = 0;
  let total = 0;

  for (let i = 0; i < dr.length; i++) {
    const distance = getDist(currIdx, dr[i]);
    // console.log(`i: ${i}, s: ${dis[currIdx]}, e: ${dr[i]}, dist: ${distance}`);
    currIdx = d[dr[i]];
    total += distance
  }

  return total;
}

console.log('Part 1 Total: ', getTotal(input));

// manually sorted the colors actually in the input
const st = { 'r': 0, 'v': 1, 'b': 2, 'g': 3, 'o': 4} as Record<D, number>
const sorted = input.sort((a, b) => {
  return st[a] - st[b];
})

console.log('Part 2 Total', getTotal(sorted));
