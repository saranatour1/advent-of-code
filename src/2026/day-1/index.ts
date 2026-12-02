import fs, { readFileSync } from 'node:fs';

// Main runnable code
export const main = () => {
  console.log("Part 1", part1())
  console.log("Part 2", part2())
}

const part1 = () => {
  const li = readLines(null).split('\n').map(n => Number(n));

  const sequence = new Map<number, number>();

  li.forEach(n => {
    sequence.set(n, (sequence.get(n) ?? 0) + 1)
  })

  const sorted = Array.from(sequence).toSorted((a, b) => b[1] - a[1]);

  const topThree = sorted.slice(0, 3);

  return topThree.reduce((prev, [curr]) => prev * curr, 1)
}


const part2 = () => {
  const li = readLines(null).split('\n').map(n => Number(n));

  const sequence = new Map<number, number>();

  li.forEach(n => {
    sequence.set(n, (sequence.get(n) ?? 0) + 1)
  })

  const sorted = Array.from(sequence).toSorted((a, b) => b[1] - a[1]);

  const leastThree = sorted.slice(-3);

  return leastThree.reduce((prev, [curr]) => prev * curr, 1)
}



const exampleInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`

// for unit tests
const exampleOutput = 186276


/** shared READ LINES OF TEXT AND RETURN AN ARRAY OF NUMBERS, ORDER DOES NOT MATTER */
export const readLines = (filePath:string | null) => {
  const file = readFileSync(filePath ?? './src/2026/day-1/input.txt', 'utf-8')
  return file
}