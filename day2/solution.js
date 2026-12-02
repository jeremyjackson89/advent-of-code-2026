import { parseInput } from "../utils.js";

const useTest = process.argv[2] && process.argv[2] == "test";
const input = parseInput(process.cwd() + `/day2/${ useTest ? "test" : "input" }.txt`);

// red, orange, yellow, green, blue, violet
const waypoints = "roygbv";
const waypointCount = waypoints.length;

function getTravelDistance(instructions) {
	const instructionCount = instructions.length;

	let instructionIndex = 0;
	let waypointIndex = 0;
	let totalDistance = 0;

	while (true) {
		if (waypoints[waypointIndex] === instructions[instructionIndex] && totalDistance > 0) {
			instructionIndex++;
			if (instructionIndex === instructionCount) {
				break;
			}
		}
		waypointIndex = (waypointIndex + 1) % waypointCount;
		totalDistance++;
	}
	return totalDistance;
}

function part1() {
	return getTravelDistance(input);
}

function part2() {
	const weights = {
		"r": 6,
		"v": 5,
		"b": 4,
		"g": 3,
		"y": 2,
		"o": 1
	};
	const rearrangedInstructions = input.split("").sort((a, b) => weights[b] - weights[a]).join("");
	return getTravelDistance(rearrangedInstructions);
}

const startPart1 = performance.now()
console.log(`part1 solution: ${ part1() } (${ performance.now() - startPart1 }ms)`);
const startPart2 = performance.now()
console.log(`part2 solution: ${ part2() } (${ performance.now() - startPart2 }ms)`);
