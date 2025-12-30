import { type ArrayOfRange, type ArrayOfLength } from 'common/utilities/array';
import { CellCount } from './cell';

export type ZeroToNine = ArrayOfRange<10>[number];

export type Board = ArrayOfLength<
	CellCount.Row,
	ArrayOfLength<CellCount.Column, (`${number}` | '.')[]>[]
>;
export type ParsedBoard = ArrayOfLength<
	CellCount.Row,
	ArrayOfLength<CellCount.Column, ZeroToNine[]>[]
>;

const BoardTokenNumbers = {
	'.': 0,
	'1': 1,
	'2': 2,
	'3': 3,
	'4': 4,
	'5': 5,
	'6': 6,
	'7': 7,
	'8': 8,
	'9': 9,
} as const satisfies Record<string, ZeroToNine>;
export function parseBoardToken(token: string) {
	return BoardTokenNumbers[token as keyof typeof BoardTokenNumbers] ?? 0;
}

export function createEmptyParsedBoard() {
	return Array.from({ length: CellCount.Row }, () =>
		Array.from({ length: CellCount.Column }, () => 0),
	) as ParsedBoard;
}

export function createEmptyBoard() {
	return Array.from({ length: CellCount.Row }, () =>
		Array.from({ length: CellCount.Column }, () => '.'),
	) as Board;
}

export function parseBoard<Out extends $$<ParsedBoard>>(
	input: $<Board>,
	out: Out,
): Out {
	for (let row = 0; row < CellCount.Row; row++)
		for (let col = 0; col < CellCount.Column; col++) {
			const cell = input[row]![col]!;
			out[row]![col] = parseBoardToken(cell);
		}
	return out;
}

export function serializeBoard<Out extends $$<Board>>(
	parsed: $<ParsedBoard>,
	out: Out,
): Out {
	for (let row = 0; row < CellCount.Row; row++)
		for (let col = 0; col < CellCount.Column; col++) {
			const value = parsed[row]![col]!;
			out[row]![col] = value === 0 ? '.' : `${value}`;
		}
	return out;
}
