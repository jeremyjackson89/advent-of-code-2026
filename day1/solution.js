import { parseToLines } from "../utils.js";

const useTest = process.argv[2] && process.argv[2] == "test";
const idList = parseToLines(process.cwd() + `/day1/${ useTest ? "test" : "input" }.txt`);

const idCounter = {};
for (const id of idList) {
	idCounter[id] = idCounter[id] ? idCounter[id] + 1 : 1;
}

function part1() {
	const sortedIds = Object.entries(idCounter).sort(([ka, va], [kb, vb]) => vb - va);
	return Number(sortedIds[0][0]) * Number(sortedIds[1][0]) * Number(sortedIds[2][0]);
}

function part2() {
	const sortedIds = Object.entries(idCounter).sort(([ka, va], [kb, vb]) => va - vb);
	return Number(sortedIds[0][0]) * Number(sortedIds[1][0]) * Number(sortedIds[2][0]);
}

const startPart1 = performance.now()
console.log(`part1 solution: ${ part1() } (${ performance.now() - startPart1 }ms)`);
const startPart2 = performance.now()
console.log(`part2 solution: ${ part2() } (${ performance.now() - startPart2 }ms)`);