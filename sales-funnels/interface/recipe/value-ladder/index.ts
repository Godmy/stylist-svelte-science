import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_SALES_FUNNELS_VALUE_LADDER_ZONE } from '$stylist/sales-funnels/const/array/value-ladder-zone';

/** Value ladder on PyramidLayout: Each step delivers more value at a higher price. */
export interface RecipeValueLadder extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_SALES_FUNNELS_VALUE_LADDER_ZONE)[number]>,
		{
			/** Metric or badge shown in each zone, for example a conversion rate. */
			values?: Partial<Record<(typeof TOKEN_SALES_FUNNELS_VALUE_LADDER_ZONE)[number], string>>;
		}
	]
> {}
