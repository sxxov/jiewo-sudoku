import { generateChallengeAndAnswerBoard } from 'test/scaffolding/sudoku/generation';
import { describe, expect, it } from 'vitest';
import { solve as managedSolve } from 'managed';
import { solve as unmanagedSolve } from 'unmanaged';
import { solve as idiomaticSolve } from 'idiomatic';
import { clone } from 'common/utilities/clone';

const boards = Array.from({ length: 1000 }, () =>
	generateChallengeAndAnswerBoard(),
);
const managedBoards = boards.map(({ challenge, answer }) => ({
	challenge: clone(challenge),
	answer: clone(answer),
}));
const unmanagedBoards = boards.map(({ challenge, answer }) => ({
	challenge: clone(challenge),
	answer: clone(answer),
}));
const idiomaticBoards = boards.map(({ challenge, answer }) => ({
	challenge: clone(challenge),
	answer: clone(answer),
}));

describe('managed', () => {
	it('should solve all boards correctly', () => {
		for (const { challenge, answer } of managedBoards) {
			managedSolve(challenge);
			expect(challenge).toEqual(answer);
		}
	});
});

describe('unmanaged', () => {
	it('should solve all boards correctly', () => {
		for (const { challenge, answer } of unmanagedBoards) {
			unmanagedSolve(challenge);
			expect(challenge).toEqual(answer);
		}
	});
});

describe('idiomatic', () => {
	it('should solve all boards correctly', () => {
		for (const { challenge, answer } of idiomaticBoards) {
			idiomaticSolve(challenge);
			expect(challenge).toEqual(answer);
		}
	});
});
