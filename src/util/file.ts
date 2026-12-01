import { readFileSync } from "node:fs";

export function readDayFile(day: number): string {
    const filePath = `data/day${day}.txt`;
    return readFileSync(filePath, "utf-8");
}
