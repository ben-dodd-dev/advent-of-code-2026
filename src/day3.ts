import { readDayFile } from "./util/file.ts";
import { gridToCoordinatesSet } from "./util/data.ts";

class Day3 {
    private input: string;
    private coordinates: Set<[number, number]>; // column, row
    private coordinateCount: number;
    private coordinateKeys: Set<string>;

    constructor() {
        this.input = readDayFile(3);
        this.coordinates = gridToCoordinatesSet(this.input);
        this.coordinateCount = this.coordinates.size;
        this.coordinateKeys = new Set(Array.from(this.coordinates, ([x, y]) => `${x},${y}`));
    }

    part1() : void {
        let squaresFound = new Set<string>();

        for (let i = 0; i < this.coordinateCount; i++) {
            for (let j = i + 1; j < this.coordinateCount; j++) {
                const [x1, y1] = Array.from(this.coordinates)[i]!;
                const [x2, y2] = Array.from(this.coordinates)[j]!;

                if (x1 !== x2 && (x2 - x1) * (y2 - y1) > 0 && Math.abs(x2 - x1) === Math.abs(y2 - y1)) {
                    if (this.coordinateKeys.has(`${x1},${y2}`) && this.coordinateKeys.has(`${x2},${y1}`)) {
                        squaresFound.add(`${x1},${y1},${x2},${y2}`);
                    }
                }
            }
        }
        console.log(squaresFound.size);
    }

    part2() : void {
        let squaresFound = new Set<string>();

        for (let i = 0; i < this.coordinateCount; i++) {
            for (let j = i + 1; j < this.coordinateCount; j++) {
                const [x1, y1] = Array.from(this.coordinates)[i]!;
                const [x2, y2] = Array.from(this.coordinates)[j]!;

                const dx = x2 - x1;
                const dy = y2 - y1;

                const point3 = `${x2 - dy},${y2 + dx}`;
                const point4 = `${x1 - dy},${y1 + dx}`;

                if (this.coordinateKeys.has(point3) && this.coordinateKeys.has(point4)) {
                    const sortedPoints = this.sortPoints([ [x1, y1], [x2, y2], [x2 - dy, y2 + dx], [x1 - dy, y1 + dx] ]);
                    squaresFound.add(sortedPoints.join(','));
                }

                const point3Rotated = `${x2 + dy},${y2 - dx}`;
                const point4Rotated = `${x1 + dy},${y1 - dx}`;

                if (this.coordinateKeys.has(point3Rotated) && this.coordinateKeys.has(point4Rotated)) {
                    const sortedPoints = this.sortPoints([ [x1, y1], [x2, y2], [x2 + dy, y2 - dx], [x1 + dy, y1 - dx] ]);
                    squaresFound.add(sortedPoints.join(','));
                }
            }
        }
        console.log(squaresFound.size);
    }

    sortPoints(points: [number, number][]): string[] {
        return points.map(([x, y]) => `${x},${y}`).sort();
    }
}

const day3 = new Day3();
day3.part1();
day3.part2();
    