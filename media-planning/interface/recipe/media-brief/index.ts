import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { SlotFrameworkText } from '$stylist/marketing/interface/slot/framework-text';
import type { TOKEN_MEDIA_PLANNING_MEDIA_BRIEF_ZONE } from '$stylist/media-planning/const/array/media-brief-zone';

/** Media brief written block by block in StructuredTextEditor: What the media plan must achieve and within which limits. */
export interface RecipeMediaBrief extends ComputeIntersectAll<
	[SlotFrameworkGuide, SlotFrameworkText<(typeof TOKEN_MEDIA_PLANNING_MEDIA_BRIEF_ZONE)[number]>]
> {}
