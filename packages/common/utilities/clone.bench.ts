import { bench } from 'vitest';
import { clone } from './clone';

const largeObj = {
	items: Array.from({ length: 1000 }, (_, i) => ({
		id: i,
		value: `Item ${i}`,
	})),
	nested: (() => {
		const it: any = {};
		let current = it;
		for (let i = 0; i < 100; i++) {
			current.nested = {};
			current = current.nested;
		}
		return it;
	})(),
	wide: Object.fromEntries(
		Array.from(
			{ length: 100 },
			(_, i) => [`__${i}__`, `Value ${i}`] as const,
		),
	),
	circular: (() => {
		const obj: any = { name: 'circular' };
		obj.self = obj;
		return obj;
	})(),
};

bench('clone: large object', () => {
	clone(largeObj);
});
bench('structuredClone: large object', () => {
	structuredClone(largeObj);
});
