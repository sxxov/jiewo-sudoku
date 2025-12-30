/* eslint-disable @typescript-eslint/no-confusing-void-expression */
import { describe, it, expect } from 'vitest';
import { clone } from './clone';

describe('clone', () => {
	it('should deep clone objects and handle circular references', () => {
		const obj: any = {
			a: 1,
			b: {
				c: 2,
				d: [3, 4, 5],
			},
		};
		obj.self = obj; // Create a circular reference

		const clonedObj = clone(obj);

		expect(clonedObj).not.toBe(obj);
		expect(clonedObj).toEqual(obj);
		expect(clonedObj.b).not.toBe(obj.b);
		expect(clonedObj.b.d).not.toBe(obj.b.d);
		expect(clonedObj.self).toBe(clonedObj); // Circular reference should be preserved
	});

	it('should clone arrays correctly', () => {
		const arr = [1, 2, { a: 3, b: [4, 5] }] as const;
		const clonedArr = clone(arr);

		expect(clonedArr).not.toBe(arr);
		expect(clonedArr).toEqual(arr);
		expect(clonedArr[2]).not.toBe(arr[2]);
		expect(clonedArr[2].b).not.toBe(arr[2].b);
	});

	it('should handle primitive types', () => {
		expect(clone(42)).toBe(42);
		expect(clone('hello')).toBe('hello');
		expect(clone(true)).toBe(true);
		expect(clone(null)).toBeNull();
		expect(clone(undefined)).toBeUndefined();
	});

	it('should preserve & clone prototype chain', () => {
		function Parent(this: any, value: number) {
			this.value = value;
		}
		Parent.prototype.getValue = function () {
			return this.value;
		};

		const child = new (Parent as any)(10);
		const clonedChild = clone(child);

		expect(clonedChild).not.toBe(child);
		expect(clonedChild).toBeInstanceOf(Parent);
		expect(clonedChild.getValue()).toBe(10);
	});

	it('should handle builtin types like Date and RegExp', () => {
		const date = new Date();
		const regex = /test/gi;

		const clonedDate = clone(date);
		const clonedRegex = clone(regex);

		expect(clonedDate).not.toBe(date);
		expect(clonedDate.getTime()).toBe(date.getTime());

		expect(clonedRegex).not.toBe(regex);
		expect(clonedRegex.source).toBe(regex.source);
		expect(clonedRegex.flags).toBe(regex.flags);
	});
});
