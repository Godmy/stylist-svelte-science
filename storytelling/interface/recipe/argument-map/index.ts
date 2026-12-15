import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { LayoutFrameworkLink } from '$stylist/layout/type/object/framework-link';

/** Argument map on GraphLayout: A claim, its reasons and objections as a tree. */
export interface RecipeArgumentMap extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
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
