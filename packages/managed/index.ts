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

export function solve(input: $$<Board>) {
	// 1. convert to 0-9, where 0 is empty, & 1-9 are the puzzle
	const board = parseBoard(
		input,
		stack!<ParsedBoard>(createEmptyParsedBoard(), (it) => {
			for (const row of it) row.fill(0);
		}),
	);

	// 2. build bitmasks for rows, cols, and blocks plus a list of empty cells
	const masks = stack!(new MasksContainer(), (it) => { it.reset(); });

	let emptyCellCount = 0;
	const emptyCells = stack!<CellPoint[]>(
		Array.from({ length: CellCount.Row * CellCount.Column }, () => ({
			row: 0,
			col: 0,
		})),
		(it) => {
			for (let row = 0; row < CellCount.Row; row++)
				for (let col = 0; col < CellCount.Column; col++) {
					const i = row * CellCount.Column + col;
					const cell = it[i]!;

					cell.row = 0;
					cell.col = 0;
				}
		},
	);

	for (let row = 0; row < CellCount.Row; row++)
		for (let col = 0; col < CellCount.Column; col++) {
			const value = board[row]![col]!;
			if (value === 0) {
				emptyCells[emptyCellCount++] = { row, col };
				continue;
			}

			const bit = 1 << (value - 1);
			masks.add(row, col, bit);
		}
	if (emptyCellCount <= 0) return;

	// 3. backtracking solver using bit manipulation
	const { error } = solveIteratively(
		board,
		masks,
		emptyCells,
		emptyCellCount,
	);
	if (error) return err!(error);

	// 4. write numbers back to the board as strings
	serializeBoard(board, input);

	return ok!();
}

function solveIteratively(
	board: $$<ParsedBoard>,
	masks: $$<MasksContainer>,
	emptyCells: $<CellPoint[]>,
	emptyCellCount: number,
) {
	const remainingByIndex = stack!(
		Array<number | undefined>(CellCount.Row * CellCount.Column).fill(
			undefined,
		),
		(it) => { it.fill(undefined); },
	);
	const chosenBitByIndex = stack!(
		Array<number>(CellCount.Row * CellCount.Column).fill(0),
		(it) => { it.fill(0); },
	);

	for (let index = 0; index >= 0; ) {
		if (index === emptyCellCount) return ok!();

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

	return err!('No solution found');
}
