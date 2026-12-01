import { readInput, parseList } from "../utils";

const input = await readInput("./1/input.txt");
const list = parseList(input.trim());


// part 1
const countMap = list.reduce<Record<string, number>>((acc, num) => {
  if (!acc[num]) acc[num] = 0;
  acc[num]++
  return acc;
}, {});

// console.log(countMap)

const sorted = Object.entries(countMap).sort((a, b) => {
  return b[1] - a[1];
})

// console.log(sorted.splice(0, 3))

const top3 = sorted.splice(0, 3);

const top3Num = top3.map((v) => parseInt(v[0]));

const product = top3Num.reduce((acc, n) => acc * n);

console.log("Part 1 Answer: ", product)

// part 2 - least 3 common
const last3 = sorted.slice(-3)

const last3Num = last3.map((v) => parseInt(v[0]));

const productLast = last3Num.reduce((acc, n) => acc * n);

console.log("Part 2 Answer: ", productLast)
