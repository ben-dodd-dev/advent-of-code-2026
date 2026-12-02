import { readDayFile } from "./util/file.ts";
import { splitByChars } from "./util/data.ts";

class Day2 {
    private input: string
    private chars: string[];

    constructor() {
        this.input = readDayFile(2);
        this.chars = splitByChars(this.input);
    }

    part1() : number {
        const waypoints = "roygbv";
        let distanceTravelled = 0;
        let currentPos = 0;
        for (const char of this.chars) {
            let newPos = waypoints.indexOf(char);
            if (newPos > currentPos) {
                distanceTravelled += newPos - currentPos;
            } else if (newPos === currentPos) {
                distanceTravelled += 6;
            } else {
                distanceTravelled += newPos + 6 - currentPos;
            }
            currentPos = newPos;
        }
        console.log(distanceTravelled);
        return distanceTravelled;
    }

    part2() : void {
        const waypoints = "rvbgyo";
        this.chars.sort((a, b) => {
            const distanceA = waypoints.indexOf(a);
            const distanceB = waypoints.indexOf(b);
            return distanceA - distanceB;
        });
        this.part1();
    }
}

const day2 = new Day2();
day2.part1();
day2.part2();
