import { readFileSync } from "node:fs"

export const mainDay6 = () => {
  const inputText = readFileSync("./src/2026/day-6/input.txt", 'utf-8')
  // console.log(inputText)
  const copy = new Map<number, number>()
  const neighbours = new Map<number, number[]>()
  const values = inputText.split("\n").filter(l => l.trim() !== "").map(l => l.split("-")).flatMap(l => {
    const r = new Map<number, number[]>()


    l.forEach((nl, index, arr) => {
      if (index == 0) {
        r.set(Number(nl), [])
      } else {
        const str: number[] = nl.split(",").map(Number);
        r.set(Number(arr[0]), str)
      }
    })

    // console.log(r)
    return r
  })

  // console.log(values.length)
  for (const map of values) {
    for (const [key, value] of map) {
      // console.log(key,value)
      // does exist on the left side ? add the length of the right side
      copy.set(key, (copy.get(key) ?? 0) + value.length)
      // console.log(value)
      for (const nr of value) {
        // // console.log(nr)
        copy.set(nr, (copy.get(nr) ?? 0) + 1)
      }
    }
  }





  const [key, count] = [...copy.entries()].reduce((best, cur) =>
    cur[1] > best[1] ? cur : best
  )

  // console.log(key, count)
}


const example = `7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3`

const lookingFor = `4--9--2
|  |  |
1--6--5
|  |  |
3--8--7`