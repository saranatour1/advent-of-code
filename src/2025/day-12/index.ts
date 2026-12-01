import { readFileSync } from "fs";

export const day_12 = () => {
  // call Part 1 first
  const result = part1();
  console.log("Part 1: The grand total", result)

  const result2 = part2();
  console.log("Part 2: The grand total", result2)
}

const example = `0:
###
##.
##.

1:
###
##.
.##

2:
.##
###
##.

3:
##.
###
##.

4:
###
#..
###

5:
###
.#.
###

4x4: 0 0 0 0 2 0
12x5: 1 0 1 0 2 2
12x5: 1 0 1 0 3 2`

const part1 = () => {
  const file = readFileSync('./src/2025/day-12/input.txt', 'utf-8');

  const lines = file.split('\n');
  const graph: Record<string, string[]> = {};

  for (const line of lines) {
    const [from, to] = line.split(":");

    graph[from] = to?.split(" ");
  }

  const d = findAllPaths(graph, "you","out");

  return d.length
}


export function findAllPaths(
  graph: Record<string, string[]>,
  start: string,
  end: string
): string[][] {
  const results: string[][] = [];
  const path: string[] = [];

  function dfs(node: string) {
    path.push(node);

    if (node === end) {
      results.push([...path]);
      path.pop();
      return;
    }

    for (const next of graph[node] ?? []) {
      dfs(next);
    }

    path.pop();
  }

  dfs(start);

  return results;
}


const part2 = () => { }