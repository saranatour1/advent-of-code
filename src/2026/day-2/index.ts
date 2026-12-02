import { readLines } from "../day-1"

export const main = () => {
  console.log("Day2 Part 1:", part1())
}

const program = readLines('./src/2026/day-2/input.txt')

export const part1 = () => {
  console.log("distance", travel(program.trim().split("")))
}

const travel = (program: string[]) => {
  const waypoints = 'roygbv'.repeat(program.length + 1)

  let position = 0 // start on 'r'
  let total = 0

  for (const c of program) {
    const next = waypoints.indexOf(c, position + 1)

    total += next - position
    position = next         
  }

  return total
}