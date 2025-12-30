export function getLowestSetBit(num: number) {
	return num & -num;
}

export function getNumberByBit(bit: number) {
	return 31 - Math.clz32(bit) + 1;
}
