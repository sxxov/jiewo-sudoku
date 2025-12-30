import { type ParsedBoard, type ZeroToNine } from 'common/core/board';
import { type CellPoint } from 'common/core/cell';
import { type MasksContainer, MaskBits } from 'common/core/mask';
import { getLowestSetBit, getNumberByBit } from 'common/utilities/bit';

export function solveRecursively(
	board: $$<ParsedBoard>,
	masks: $$<MasksContainer>,
	emptyCells: $<CellPoint[]>,
	emptyCellCount: number,
) {
	const solveFromIndex = (index: number): boolean => {
		if (index === emptyCellCount) return true;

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
