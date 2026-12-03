import { readFileSync } from "node:fs";

export const day3 = () =>{
  console.log("Part 1", traverse())  
}


export const traverse = ()=>{
const grid= exampleInput
  .trim()
  .split(/\r?\n/)
  .flatMap((line, row) =>
    Array.from(line.matchAll(/#/g), match => ({
      row,
      col: match.index!
    }))
  );

  const rows = exampleInput.trim().split(/\r?\n/);
  const height = rows.length;
  const width = Math.max(...rows.map(r => r.length));
  const cells = new Set(grid.map(({row,col}) => `${row},${col}`));
  let squareCount = 0;

  for(const {row,col} of grid){
    for(let size = 1; row + size < height && col + size < width; size++){
      if(
        cells.has(`${row},${col + size}`) &&
        cells.has(`${row + size},${col}`) &&
        cells.has(`${row + size},${col + size}`)
      ){
        squareCount++;
      }
    }
  }
  console.log(grid)
  console.log({height, width, squareCount})
}
/** shared READ LINES OF TEXT AND RETURN AN ARRAY OF NUMBERS, ORDER DOES NOT MATTER */
const readLines = () => {
  const file = readFileSync("./src/2026/day-3/input.txt", 'utf-8')
  const lines = file

  return lines
}
const exampleInput:string = readLines()


