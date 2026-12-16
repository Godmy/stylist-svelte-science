import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';
import type { PublishingContentPlan } from '$stylist/publishing/type/object/content-plan';
import type { PublishingPublication } from '$stylist/publishing/type/object/publication';
import type { PublishingPlacement } from '$stylist/publishing/type/object/placement';

/** Publishing chain on FlowLayout: media plan → content plan → publications → placements, with counts at every stage. */
export interface RecipePublishingChain extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			mediaPlan?: PublishingMediaPlan;
			contentPlan?: PublishingContentPlan;
			publications?: PublishingPublication[];
			placements?: PublishingPlacement[];
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
