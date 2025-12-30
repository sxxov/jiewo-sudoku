import {
	createEmptyBoard,
	serializeBoard,
	type ParsedBoard,
	type ZeroToNine,
} from 'common/core/board';
import { CellCount, type CellPoint } from 'common/core/cell';
import { MaskBits, MasksContainer } from 'common/core/mask';
import { getLowestSetBit, getNumberByBit } from 'common/utilities/bit';

export function generateChallengeAndAnswerBoard() {
	const solved = createSolvedBoard();
	const challenge = createCarvedBoard(solved);

	return {
		challenge: serializeBoard(challenge, createEmptyBoard()),
		answer: serializeBoard(solved, createEmptyBoard()),
	};
}

function createSolvedBoard() {
	const board = Array.from({ length: CellCount.Row }, () =>
		Array.from({ length: CellCount.Column }, () => 0),
	) as ParsedBoard;
	const masks = new MasksContainer();

	const fill = (index: number): boolean => {
		if (index === CellCount.Row * CellCount.Column) return true;

		const row = Math.floor(index / CellCount.Column);
		const col = index % CellCount.Column;

		const available = ~masks.get(row, col) & MaskBits.All;
		if (available === 0) return false;

		const digits = extractDigits(available);
		shuffle(digits);

		for (const digit of digits) {
			const bit = 1 << (digit - 1);

			masks.add(row, col, bit);
			board[row]![col] = digit as ZeroToNine;

			if (fill(index + 1)) return true;

			board[row]![col] = 0;
			masks.delete(row, col, bit);
		}

		return false;
	};

	if (!fill(0)) throw new Error('Unable to generate solved board');

	return board;
}

function createCarvedBoard(solved: ParsedBoard) {
	const puzzle = solved.map((row) => row.slice()) as ParsedBoard;

	const positions = Array.from(
		{ length: CellCount.Row * CellCount.Column },
		(_, index) => index,
	);
	shuffle(positions);

	const targetRemovals = 45;
	let removed = 0;

	for (const position of positions) {
		if (removed >= targetRemovals) break;

		const row = Math.floor(position / CellCount.Column);
		const col = position % CellCount.Column;
		const current = puzzle[row]![col]!;

		if (current === 0) continue;

		puzzle[row]![col] = 0;

		if (hasUniqueSolution(puzzle)) {
			removed++;
			continue;
		}

		puzzle[row]![col] = current;
	}

	return puzzle;
}

function hasUniqueSolution(board: ParsedBoard) {
	const working = board.map((row) => row.slice()) as ParsedBoard;
	const masks = new MasksContainer();
	const emptyCells: CellPoint[] = [];

	for (let row = 0; row < CellCount.Row; row++)
		for (let col = 0; col < CellCount.Column; col++) {
			const value = working[row]![col]!;
			if (value === 0) {
				emptyCells.push({ row, col });
				continue;
			}

			const bit = 1 << (value - 1);
			if ((masks.get(row, col) & bit) !== 0) return false;

			masks.add(row, col, bit);
		}

	return countSolutions(working, masks, emptyCells, 0, 2) === 1;
}

function countSolutions(
	board: ParsedBoard,
	masks: MasksContainer,
	emptyCells: CellPoint[],
	index: number,
	limit: number,
) {
	if (index === emptyCells.length) return 1;

	const { row, col } = emptyCells[index]!;
	let available = ~masks.get(row, col) & MaskBits.All;

	if (available === 0) return 0;

	let solutions = 0;
	while (available !== 0 && solutions < limit) {
		const bit = getLowestSetBit(available);
		const digit = getNumberByBit(bit) as ZeroToNine;

		masks.add(row, col, bit);
		board[row]![col] = digit;

		solutions += countSolutions(
			board,
			masks,
			emptyCells,
			index + 1,
			limit - solutions,
		);

		masks.delete(row, col, bit);
		board[row]![col] = 0;

		available ^= bit;
	}

	return solutions;
}

function extractDigits(mask: number) {
	const digits: number[] = [];

	while (mask !== 0) {
		const bit = getLowestSetBit(mask);
		digits.push(getNumberByBit(bit));
		mask ^= bit;
	}

	return digits;
}

function shuffle<T>(values: T[]) {
	for (let i = values.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[values[i], values[j]] = [values[j]!, values[i]!];
	}
}
