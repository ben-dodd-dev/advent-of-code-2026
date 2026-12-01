import { readDayFile } from "./util/file.ts";
import { splitByLines } from "./util/data.ts";

class Day1 {
    private input: string;
    private lines: string[];

    private hashMap: Map<string, number>; 

    constructor() {
        this.input = readDayFile(1);
        this.lines = splitByLines(this.input);
        this.hashMap = new Map();
    }

    part1() : void {
        for (const line of this.lines) {
            if (this.hashMap.has(line)) {
                this.hashMap.set(line, this.hashMap.get(line)! + 1);
            } else {
                this.hashMap.set(line, 1);
            }
        }

        const top3 = Array.from(this.hashMap.entries())
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(entry => Number(entry[0]));
        const factor = top3.reduce((acc, val) => acc * val, 1);
        console.log(factor);
    }

    part2() : void {
        const bottom3 = Array.from(this.hashMap.entries())
            .sort((a, b) => a[1] - b[1])
            .slice(0, 3)
            .map(entry => Number(entry[0]));
        const factor = bottom3.reduce((acc, val) => acc * val, 1);
        console.log(factor);
    }
}

const day1 = new Day1();
day1.part1();
day1.part2();
