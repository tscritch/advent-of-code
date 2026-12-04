import { readInput } from "../utils";

const input = await readInput("./3/input.txt");
// const input = await readInput("./3/test-input.txt");
const rows = input.trim().split('\n') as string[];
const grid: string[][] = rows.map((r) => r.trim().split(''));

function isTree(r: number, c: number): boolean {
  // console.log('IS TREE', r, grid[r])
  return grid[r][c] === '#';
}

function isTreeSafe(r: number, c: number): boolean {
  // slower cause of initial bounds check
  if (!grid[r] || !grid[r][c]) return false;
  return grid[r][c] === '#';
}

type pos = [number, number]
function printSquare(trees: pos[]) {
  const top = trees[0]
  const minCol = Math.min(trees[0][1], trees[1][1], trees[2][1], trees[3][1])
  const maxRow = Math.max(trees[0][0], trees[0][0], trees[2][0], trees[3][0])
  const size = maxRow - top[0];

  const norm = trees.map((tree) => {
    return [tree[0] - top[0], tree[1] + Math.abs(minCol)]
  })

  const maxCol = Math.max(norm[0][1], norm[0][1], norm[2][1], norm[3][1], maxRow)

  for (let i = 0; i <= maxCol; i++) {
    const row = new Array(maxCol+1).fill('.');
    const col = norm.filter(t => t[0] === i)
    if (col.length > 0) col.forEach(c => row[c[1]] = '#')
    console.log(row.join(''));
  }
}

// start counting from top left to bottom right
function findSquares(r: number, c: number, withRot = false): number {
  let count = 0;

  // space left to search (length - index - 1 ie 10 - 8 - 1)
  // ie 0,0  len 5x5    5 - 0 - 1 = 4
  const max = Math.min((grid[0].length) - c - 1, grid.length - 1 - r);
  if (max === 0) return 0;

  for (let size = 1; size <= max; size++) {
    // check to the right, down, diagonal
    if (isTree(r, c + size) && isTree(r + size, c) && isTree(r + size, c + size)) {
      // printSquare([[r, c], [r, c+size], [r+size, c], [r+size, c+size]])
      count++;
    }
  }

  if (withRot) {
    const rotMax = Math.max(grid.length, grid[0].length)
    for (let size = 1; size <= rotMax; size++) {
      for (let rot = 1; rot < size; rot++) {
        // console.log(`{${r}, ${c}}, size ${size}, rot ${rot}`)
        // c (c + size)  (size - rot)           (size / 2) - rot + 1    size - (rot*2)
        // printSquare([[r, c], [r + rot, c + size - rot], [r + size - rot, c - rot], [r + size, c + ((size) - (rot * 2))]])
        // top right                          bottom left/down                    bottom right / diagonal
        if (isTreeSafe(r + rot, c + size - rot) && isTreeSafe(r + size - rot, c - rot) && isTreeSafe(r + size, c + ((size) - (rot * 2)))) {
          count++;
        }
      }
    }
  }

  return count;
}

{
  // Part 1
  let total = 0;

  // minus 1 to skip last row and column
  for (let i = 0; i < grid.length - 1; i++) {
    for (let j = 0; j < grid[0].length - 1; j++) {

      if (isTree(i, j)) {
        total += findSquares(i, j);
      }
    }
  }

  console.log("Part 1 Total:", total);
}

{
  // Part 2
  let total = 0;

  // minus 1 to skip last row and column
  for (let i = 0; i < grid.length - 1; i++) {
    for (let j = 0; j < grid[0].length - 1; j++) {

      if (isTree(i, j)) {
        total += findSquares(i, j, true);
      }
    }
  }

  console.log("Part 2 Total:", total);
}
