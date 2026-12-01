import fs from "node:fs";

export function parseInput(path) {
    return fs.readFileSync(path, "utf8");
}

export function parseToLines(path, separator = "\n") {
    return parseInput(path).split(separator);
}

export function parseToGrid(path, separator = "\n", lineSeparator = "") {
    const lines = parseToLines(path, separator);
    const grid = [];
    for (const line of lines) {
        grid.push(line.split(lineSeparator));
    }
    return grid;
}

export function parseToNumberGrid(path, separator = "\n", lineSeparator = "") {
    const lines = parseToLines(path, separator);
    const grid = [];
    for (const line of lines) {
        const numbers = [];
        for (const number of line) {
            numbers.push(Number(number));
        }
        grid.push(numbers);
    }
    return grid;
}
