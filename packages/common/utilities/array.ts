export type ArrayOfLength<
	Length extends number,
	Source extends unknown[] = undefined[],
	Accumulator extends unknown[] = [],
> =
	Accumulator['length'] extends Length ? Accumulator
	:	ArrayOfLength<
			Length,
			Source,
			[...Accumulator, Source[Accumulator['length']]]
		>;
export type ArrayOfRange<
	Length extends number,
	Accumulator extends unknown[] = [],
> =
	Accumulator['length'] extends Length ? Accumulator
	:	ArrayOfRange<Length, [...Accumulator, Accumulator['length']]>;
