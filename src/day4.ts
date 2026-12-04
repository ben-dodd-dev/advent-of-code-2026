import { assert } from "node:console";
import { readDayFile } from "./util/file.ts";
import { splitByLines } from "./util/data.ts";

class Day4 {
    private input: string;
    public barcodes: string[];

    constructor() {
        this.input = readDayFile(4);
        this.barcodes = splitByLines(this.input);
    }

    part1(barcodes: string[]) : number {
        let instructionCount = 0;
        for (const barcode of barcodes) {
            instructionCount += this.processBarcode(barcode);
        }
        return instructionCount;
    }

    part2(barcodes: string[]) : number {
        const bigBarcode = barcodes.join('');
        return this.processBarcode(bigBarcode);
    }

    processBarcode(barcode: string) : number {
        const size = barcode.length;
        for (let i = 1; i < size; i++) {
            if (this.patternFits(barcode, i)) return i;
        }
        return size;
    }

    patternFits(barcode: string, patternSize: number) : boolean {
        const slot = Array(patternSize).fill('?');
        const size = barcode.length;
        for (let i = 0; i < size; i++) {
            const char = barcode[i]!;
            if (char === '?') continue;

            const r = i % patternSize;

            if (slot[r] === '?') {
                slot[r] = char;
            } else if (slot[r] !== char) {
                return false;
            }
        }
        return true;
    }

    processBarcode_test() : void {
        let out: number;
        let testBarcode = "rgbrgbrgbr";
        out = this.processBarcode(testBarcode);
        assert(out === 3, `1. Expected 3 but got ${out}`);

        testBarcode = "?rv";
        out = this.processBarcode(testBarcode);
        assert(out === 2, `2. Expected 2 but got ${out}`);

        testBarcode = "o??v???y"
        out = this.processBarcode(testBarcode);
        assert(out === 5, `3. Expected 5 but got ${out}`);

        testBarcode = "??bg?v??"
        out = this.processBarcode(testBarcode);
        assert(out === 4, `4. Expected 4 but got ${out}`);

        testBarcode = "??b?????";
        out = this.processBarcode(testBarcode);
        assert(out === 1, `5. Expected 1 but got ${out}`);

        testBarcode = "???";
        out = this.processBarcode(testBarcode);
        assert(out === 1, `6. Expected 1 but got ${out}`);
    }
}

const day4 = new Day4();
// day4.processBarcode_test();
console.log(day4.part1(day4.barcodes));
console.log(day4.part2(day4.barcodes));
