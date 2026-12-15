import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_SALES_FUNNELS_PRODUCT_LAUNCH_FORMULA_ZONE } from '$stylist/sales-funnels/const/array/product-launch-formula-zone';

/** Product launch formula on FlowLayout: Pre-prelaunch, three prelaunch contents, open and close cart. */
export interface RecipeProductLaunchFormula extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_SALES_FUNNELS_PRODUCT_LAUNCH_FORMULA_ZONE)[number]>
	]
> {}
