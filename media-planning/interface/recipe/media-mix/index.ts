import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { LayoutFrameworkScore } from '$stylist/layout/type/object/framework-score';

/** Media mix on ScaleLayout: Share of the budget by channel, in percent. */
export interface RecipeMediaMix extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			items: LayoutFrameworkScore[];
			/** Top of the scale for items without their own max; 100 by default. */
			max?: number;
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
