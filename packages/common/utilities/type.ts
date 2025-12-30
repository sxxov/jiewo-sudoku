export function cast<T>(value: unknown): asserts value is T {
	//
}

export function nameof<T extends string>(container: Record<T, unknown>): T {
	for (const key in container) if (Object.hasOwn(container, key)) return key;

	return '<anonymous>' as T;
}

export function some<T>(value: T | undefined | null): value is T {
	return value !== undefined && value !== null;
}
