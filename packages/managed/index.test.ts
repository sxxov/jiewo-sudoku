import { solve } from '.';
import { describe, it, expect } from 'vitest';
import { clone } from 'common/utilities/clone';
import { Leet } from 'test/scaffolding/sudoku/leet';

describe('solve', () => {
	it("should solve leetcode's board", () => {
		const board = clone(Leet.Challenge);
		solve(board);
		expect(board).toEqual(Leet.Answer);
	});
});
