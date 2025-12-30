import { generateChallengeAndAnswerBoard } from 'test/scaffolding/sudoku/generation';
import { bench } from 'vitest';
import { solve as managedSolve } from 'managed';
import { solve as unmanagedSolve } from 'unmanaged';
import { solve as idiomaticSolve } from 'idiomatic';

const passes = 100;

let managedBoards: ReturnType<typeof generateChallengeAndAnswerBoard>[];
let unmanagedBoards: ReturnType<typeof generateChallengeAndAnswerBoard>[];
let idiomaticBoards: ReturnType<typeof generateChallengeAndAnswerBoard>[];

bench(
	'managed',
	() => {
		for (const { challenge } of managedBoards) managedSolve(challenge);
	},
	{
		setup: () => {
			managedBoards = Array.from({ length: passes }, () =>
				generateChallengeAndAnswerBoard(),
			);
		},
	},
);

bench(
	'unmanaged',
	() => {
		for (const { challenge } of unmanagedBoards) unmanagedSolve(challenge);
	},
	{
		setup: () => {
			unmanagedBoards = Array.from({ length: passes }, () =>
				generateChallengeAndAnswerBoard(),
			);
		},
	},
);

bench(
	'idiomatic',
	() => {
		for (const { challenge } of idiomaticBoards) idiomaticSolve(challenge);
	},
	{
		setup: () => {
			idiomaticBoards = Array.from({ length: passes }, () =>
				generateChallengeAndAnswerBoard(),
			);
		},
	},
);
