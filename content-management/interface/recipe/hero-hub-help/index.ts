import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_CONTENT_MANAGEMENT_HERO_HUB_HELP_ZONE } from '$stylist/content-management/const/array/hero-hub-help-zone';

/** Hero · Hub · Help on PyramidLayout: Rare big moments on top, regular content in the middle, evergreen help at the base. */
export interface RecipeHeroHubHelp extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_CONTENT_MANAGEMENT_HERO_HUB_HELP_ZONE)[number]>
	]
> {}
