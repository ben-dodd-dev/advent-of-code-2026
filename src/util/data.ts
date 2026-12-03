export function splitByLines(data: string): string[] {
    return data.split('\n');
}

export function splitByChars(data: string): string[] {
    return data.split('');
}

export function gridToCoordinatesSet(data: string): Set<[number, number]> {
    const coordinates = new Set<[number, number]>();
    const lines = splitByLines(data);
    for (let y = 0; y < lines.length; y++) {
        for (let x = 0; x < lines[y]!.length; x++) {
            if (lines[y]![x] !== '.') {
                coordinates.add([x, y]);
            }
        }
    }
    return coordinates;
}