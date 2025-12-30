export const enum BoxCount {
	Row = 3,
	Column = 3,
}

export function getBoxRow(cellRow: number) {
	return Math.floor(cellRow / BoxCount.Row);
}

export function getBoxCol(cellCol: number) {
	return Math.floor(cellCol / BoxCount.Column);
}
