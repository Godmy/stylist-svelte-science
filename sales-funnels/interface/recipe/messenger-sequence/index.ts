import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { LayoutFrameworkLink } from '$stylist/layout/type/object/framework-link';

/** Messenger sequence on GraphLayout: Messages with triggers and delays. */
export interface RecipeMessengerSequence extends ComputeIntersectAll<
	[
		{
			/** Steps of the scenario. */
			steps: LayoutFrameworkBlock[];
			/** Transitions between steps with conditions and delays. */
			links: LayoutFrameworkLink[];
			title?: string;
			description?: string;
			/** Custom step rendering; FrameworkBlock when omitted. */
			block?: Snippet<[LayoutFrameworkBlock, number]>;
			class?: string;
		}
	]
> {}
