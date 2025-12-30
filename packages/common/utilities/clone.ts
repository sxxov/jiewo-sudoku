import { cast } from './type';

const placeholder = { prototype: undefined };
const {
	ImageBitmap = placeholder,
	AudioData = placeholder,
	VideoFrame = placeholder,
	OffscreenCanvas = placeholder,
	FileList = placeholder,

	Node = placeholder,
	Element = placeholder,
	Text = placeholder,
	Comment = placeholder,
	Document = placeholder,
	ShadowRoot = placeholder,
	DocumentFragment = placeholder,
} = globalThis;

// eslint-disable-next-line complexity
export function clone<T>(input: T, references = new WeakMap<any>()): T {
	if (!input || typeof input !== 'object') return input;

	let reference = references.get(input);
	if (!reference)
		if (Array.isArray(input)) {
			const output = input.map((item) =>
				clone(item, references),
			) as unknown as T;

			references.set(input, output);
			reference = output;
		} else {
			const prototype = Object.getPrototypeOf(input);

			let output: any;
			switch (prototype) {
				case Map.prototype: {
					cast<Map<unknown, unknown>>(input);

					output = new Map();
					references.set(input, output);

					for (const [key, value] of input.entries())
						output.set(
							clone(key, references),
							clone(value, references),
						);

					break;
				}

				case Set.prototype: {
					cast<Set<unknown>>(input);

					output = new Set();
					references.set(input, output);

					for (const value of input.values())
						output.add(clone(value, references));

					break;
				}

				case ArrayBuffer.prototype:
				case SharedArrayBuffer.prototype:
				case DataView.prototype:
				case Int8Array.prototype:
				case Uint8Array.prototype:
				case Uint8ClampedArray.prototype:
				case Int16Array.prototype:
				case Uint16Array.prototype:
				case Int32Array.prototype:
				case Uint32Array.prototype:
				case Float32Array.prototype:
				case Float64Array.prototype:
				case BigInt64Array.prototype:
				case BigUint64Array.prototype: {
					cast<ArrayBuffer>(input);
					output = input.slice(0);
					references.set(input, output);

					break;
				}

				case Date.prototype:
				case RegExp.prototype:
				case Error.prototype:
				case TypeError.prototype:
				case RangeError.prototype:
				case ReferenceError.prototype:
				case SyntaxError.prototype:
				case URIError.prototype:
				case EvalError.prototype:
				case MessagePort.prototype:
				case ReadableStream.prototype:
				case WritableStream.prototype:
				case TransformStream.prototype:
				case ImageBitmap.prototype:
				case AudioData.prototype:
				case VideoFrame.prototype:
				case OffscreenCanvas.prototype:
				case Blob.prototype:
				case File.prototype:
				case FileList.prototype:
				case DOMException.prototype:
				case CryptoKey.prototype:
				case Headers.prototype:
				case Request.prototype:
				case Response.prototype:
				case URL.prototype:
				case URLSearchParams.prototype:
				case Intl.Collator.prototype:
				case Intl.DateTimeFormat.prototype:
				case Intl.NumberFormat.prototype:
				case Intl.PluralRules.prototype:
				case Intl.RelativeTimeFormat.prototype: {
					output = structuredClone(input);
					references.set(input, output);

					break;
				}

				case Node.prototype:
				case Element.prototype:
				case Text.prototype:
				case Comment.prototype:
				case Document.prototype:
				case ShadowRoot.prototype:
				case DocumentFragment.prototype: {
					cast<Node>(input);
					output = input.cloneNode(true);
					references.set(input, output);

					break;
				}

				case Object.prototype: {
					output = {};
					references.set(input, output);

					for (const key in input) {
						if (!Object.hasOwn(input, key)) continue;
						output[key] = clone(input[key], references);
					}
					break;
				}

				case null:
				default: {
					output = Object.create(prototype);
					references.set(input, output);

					for (const key in input) {
						if (!Object.hasOwn(input, key)) continue;
						output[key] = clone(input[key], references);
					}
				}
			}

			reference = output;
		}

	return reference;
}
