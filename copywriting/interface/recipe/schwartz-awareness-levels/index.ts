import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_COPYWRITING_SCHWARTZ_AWARENESS_LEVELS_ZONE } from '$stylist/copywriting/const/array/schwartz-awareness-levels-zone';

/** Schwartz awareness levels on FlowLayout: How much the reader knows decides how the text starts. */
export interface RecipeSchwartzAwarenessLevels extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		SlotFrameworkEntries<(typeof TOKEN_COPYWRITING_SCHWARTZ_AWARENESS_LEVELS_ZONE)[number]>
	]
> {}
