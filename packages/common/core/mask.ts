import { type ArrayOfLength } from 'common/utilities/array';
import { getBoxCol, getBoxRow, type BoxCount } from './box';
import { type CellCount } from './cell';

export const enum MaskBits {
	None = 0b000_000_000,
	All = 0b111_111_111,
}

export class MasksContainer {
	public row: ArrayOfLength<CellCount.Row, number[]> = [
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
	];
	public col: ArrayOfLength<CellCount.Column, number[]> = [
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
		MaskBits.None,
	];
	public box: ArrayOfLength<
		BoxCount.Row,
		ArrayOfLength<BoxCount.Column, number[]>[]
	> = [
		[MaskBits.None, MaskBits.None, MaskBits.None],
		[MaskBits.None, MaskBits.None, MaskBits.None],
		[MaskBits.None, MaskBits.None, MaskBits.None],
	];

	public reset() {
		this.row.fill(MaskBits.None);
		this.col.fill(MaskBits.None);
		for (const row of this.box) row.fill(MaskBits.None);
	}

	public add(this: $$<this>, row: number, col: number, bit: number) {
		this.row[row]! |= bit;
		this.col[col]! |= bit;
		this.box[getBoxRow(row)]![getBoxCol(col)]! |= bit;
	}

	public get(this: $<this>, row: number, col: number) {
		return (
			this.row[row]! |
			this.col[col]! |
			this.box[getBoxRow(row)]![getBoxCol(col)]!
		);
	}

	public delete(this: $$<this>, row: number, col: number, bit: number) {
		this.row[row]! ^= bit;
		this.col[col]! ^= bit;
		this.box[getBoxRow(row)]![getBoxCol(col)]! ^= bit;
	}
}
