import { type ParsedBoard, type ZeroToNine } from 'common/core/board';
import { type CellPoint, CellCount } from 'common/core/cell';
import { type MasksContainer, MaskBits } from 'common/core/mask';
import { getLowestSetBit, getNumberByBit } from 'common/utilities/bit';
import { some } from 'common/utilities/type';

export function solveIteratively(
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
