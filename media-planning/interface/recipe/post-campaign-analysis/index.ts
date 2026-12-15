import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { LayoutFrameworkScore } from '$stylist/layout/type/object/framework-score';

/** Post-campaign analysis on ScaleLayout: Fact against plan for every KPI. */
export interface RecipePostCampaignAnalysis extends ComputeIntersectAll<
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
