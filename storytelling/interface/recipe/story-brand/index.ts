import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_STORYTELLING_STORY_BRAND_ZONE } from '$stylist/storytelling/const/array/story-brand-zone';

/** StoryBrand on FlowLayout: The customer is the hero, the brand is the guide. */
export interface RecipeStoryBrand extends ComputeIntersectAll<
	[SlotFrameworkEntries<(typeof TOKEN_STORYTELLING_STORY_BRAND_ZONE)[number]>]
> {}
