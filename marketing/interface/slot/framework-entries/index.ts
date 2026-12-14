import type { Snippet } from 'svelte';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';

/**
 * Content of a marketing framework whose zones are `TZone`: entries written into each zone, the
 * heading and the custom block rendering passed to the underlying layout.
 */
export interface SlotFrameworkEntries<TZone extends string> {
	/** Entries by zone. */
	entries?: Partial<Record<TZone, string[]>>;
	/** Heading; the framework name when omitted. */
	title?: string;
	/** Note under the heading; the framework description when omitted. */
	description?: string;
	/** Custom block rendering; FrameworkBlock when omitted. */
	block?: Snippet<[LayoutFrameworkBlock, number]>;
	class?: string;
}
