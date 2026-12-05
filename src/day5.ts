import { readDayFile } from "./util/file.ts";

type Operation = {
    name: string;
    exec: (current: number) => number | null;
}

const OperationType = {
    Digit: "Digit",
    Multiply: "Multiply",
    Divide: "Divide",
    Replace: "Replace",
    Oct: "Oct",
    Backspace: "Backspace"
} as const;

class Day5 {
    private input: string;
    private operations: Operation[];

    constructor() {
        this.input = readDayFile(5);
        this.operations = this.createOperations();
    }

    parseOperation(group: string): Operation | null {
        // Convert to octal
        if (group === 'oct') {
            console.log(`Add operation [oct]`);
            return {
                name: OperationType.Oct,
                exec: (number) => (number >= 0 ? Number(number.toString(8)) : 0)
            }
        }

        // Strip right digit
        if (group === 'bksp') {
            console.log(`Add operation [bksp]`);
            return {
                name: OperationType.Backspace,
                exec: (number) => {
                    const str = number.toString();
                    const trimmed = str.slice(0, -1);
                    return trimmed === '' ? 0 : Number(trimmed);
                }
            }
        }

        // Append digit
        if (/^\d+$/.test(group)) {
            console.log(`Add operation [${group}]`);
            return {
                name: OperationType.Digit,
                exec: (number) => {
                    const result = Number(`${number === 0 ? '' : number}${group}`);
                    return Number.isSafeInteger(result) ? result : null;
                }
            }
        }

        // Multiply
        const multiplyMatch = group.match(/^\*(-?\d+)$/);
        if (multiplyMatch) {
            const factor = Number(multiplyMatch[1]);
            console.log(`Add operation [*${factor}]`);
            return {
                name: OperationType.Multiply,
                exec: (number) => {
                    const result = number * factor;
                    return Number.isSafeInteger(result) ? result : null;
                }
            }
        }

        // Divide
        const divideMatch = group.match(/^\/(-?\d+)$/);
        if (divideMatch) {
            const divisor = Number(divideMatch[1]);
            console.log(`Add operation [/${divisor}]`);
            return {
                name: OperationType.Divide,
                exec: (number) => {
                    if (divisor === 0) return null;
                    const result = number / divisor;
                    return Number.isSafeInteger(Math.floor(result)) ? Math.floor(result) : null;
                }
            }
        }

        // Replacement
        const replaceMatch = group.match(/^(\d+)->(\d+)$/);
        if (replaceMatch) {
            const from = replaceMatch[1]!;
            const to = replaceMatch[2]!;
            console.log(`Add operation [${from} -> ${to}]`)
            return {
                name: OperationType.Replace,
                exec: (number) => Number(number.toString().replaceAll(from, to))
            }
        }

        return null;
    }

    createOperations() : Operation[] {
        const groups = this.input.matchAll(/\[([^\]]+)\]/g);
        return Array.from(groups, (group) => this.parseOperation(group[1]!)!);
    }

    part1() : void {
        let value = 0;
        const maxOperations = 3;

        const shortestPaths = new Map<number, string[]>([[value, []]]);

        const queue: Array<{ value: number, path: string[] }> = [{ value, path: [] }];

        while (queue.length > 0) {
            const {value, path} = queue.shift()!;

            if (path.length >= maxOperations) continue;

            for (const operation of this.operations) {
                const nextValue = operation.exec(value);
                if (nextValue === null) continue;

                const nextPath = [...path, operation.name];
                const existingPath = shortestPaths.get(nextValue);
                if (!existingPath || nextPath.length < existingPath.length) {
                    shortestPaths.set(nextValue, nextPath);
                    queue.push({ value: nextValue, path: nextPath });
                }
            }
        }

        const total = Array.from(shortestPaths.keys()).reduce((sum, value) => sum + value, 0);
        console.log(total);
    }

    part2() : void {
        let value = 0;
        const maxDigits = 4;

        const shortestPaths = new Map<number, string[]>([[value, []]]);

        const queue: Array<{ value: number, path: string[] }> = [{ value, path: [] }];

        while (queue.length > 0) {
            const {value, path} = queue.shift()!;

            for (const operation of this.operations) {
                const nextValue = operation.exec(value);

                if (nextValue === null) continue;

                if (nextValue.toString().length > maxDigits) continue;

                const nextPath = [...path, operation.name];
                const existingPath = shortestPaths.get(nextValue);
                if (!existingPath || nextPath.length < existingPath.length) {
                    shortestPaths.set(nextValue, nextPath);
                    queue.push({ value: nextValue, path: nextPath });
                }
            }
        }

        const total = Array.from(shortestPaths.keys()).reduce((sum, value) => sum + value, 0);
        console.log(total);
    }
}

const day5 = new Day5();
day5.part1();
day5.part2();
