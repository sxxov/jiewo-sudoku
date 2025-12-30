import {
	createEmptyParsedBoard,
	parseBoard,
	serializeBoard,
	type Board,
	type ParsedBoard,
	type ZeroToNine,
} from 'common/core/board';
import { CellCount, type CellPoint } from 'common/core/cell';
import { MaskBits, MasksContainer } from 'common/core/mask';
import { getLowestSetBit, getNumberByBit } from 'common/utilities/bit';
import { some } from 'common/utilities/type';

export function solve(input: Board) {
	// 1. convert to 0-9, where 0 is empty, & 1-9 are the puzzle
	const board = parseBoard(input, createEmptyParsedBoard());

	// 2. build bitmasks for rows, cols, and blocks plus a list of empty cells
	const masks = new MasksContainer();

	const emptyCells: { row: number; col: number }[] = [];
	for (let row = 0; row < CellCount.Row; row++)
		for (let col = 0; col < CellCount.Column; col++) {
			const value = board[row]![col]!;
			if (value === 0) {
				emptyCells.push({ row, col });
				continue;
			}

			const bit = 1 << (value - 1);
			masks.add(row, col, bit);
		}
	if (emptyCells.length <= 0) return;

	// 3. backtracking solver using bit manipulation
	// throws exception!
	// // uncomment below to try the iterative version, which is
	// // the same implementation as in unmanaged/managed packages.
	// // we use the recursive by default here as it's probably what
	// // your PM would want to review.
	// solveIteratively(board, masks, emptyCells);
	solveRecursively(board, masks, emptyCells);

	// 4. write numbers back to the board as strings
	serializeBoard(board, input);
}

function solveRecursively(
	board: ParsedBoard,
	masks: MasksContainer,
	emptyCells: CellPoint[],
) {
	const solveFromIndex = (index: number): boolean => {
		if (index === emptyCells.length) return true;

		const { row, col } = emptyCells[index]!;
		let available = ~masks.get(row, col) & MaskBits.All;

		while (available !== 0) {
			const bit = getLowestSetBit(available);
			const digit = getNumberByBit(bit);

			masks.add(row, col, bit);
			board[row]![col] = digit as ZeroToNine;

			if (solveFromIndex(index + 1)) return true;

			masks.delete(row, col, bit);
			board[row]![col] = 0;

			available ^= bit;
		}

		return false;
	};

	const solved = solveFromIndex(0);
	if (!solved) throw new Error('No solution found');
}

// uncomment above to use
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function solveIteratively(
	board: ParsedBoard,
	masks: MasksContainer,
	emptyCells: CellPoint[],
) {
	const remainingByIndex = Array<number | undefined>(
		CellCount.Row * CellCount.Column,
	).fill(undefined);
	const chosenBitByIndex = Array<number>(
		CellCount.Row * CellCount.Column,
	).fill(0);

	for (let index = 0; index >= 0; ) {
		if (index === emptyCells.length) return;

		const { row, col } = emptyCells[index]!;

		if (chosenBitByIndex[index] !== 0) {
			const bit = chosenBitByIndex[index]!;

			masks.delete(row, col, bit);
			board[row]![col] = 0;
			chosenBitByIndex[index] = 0;
		}

		let available = remainingByIndex[index];

		if (!some(available)) available = ~masks.get(row, col) & MaskBits.All;

		if (available === 0) {
			remainingByIndex[index] = undefined;
			index--;
			continue;
		}

		const bit = getLowestSetBit(available);
		const digit = getNumberByBit(bit);

		remainingByIndex[index] = available ^ bit;
		chosenBitByIndex[index] = bit;

		masks.add(row, col, bit);
		board[row]![col] = digit as ZeroToNine;

		index++;
	}

	throw new Error('No solution found');
}
