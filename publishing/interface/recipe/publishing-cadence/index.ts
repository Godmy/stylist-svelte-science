import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';
import type { PublishingPlacement } from '$stylist/publishing/type/object/placement';

/** Channel regularity on ScaleLayout: placements planned in the media plan period against the releases its frequency requires. */
export interface RecipePublishingCadence extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			mediaPlan: PublishingMediaPlan;
			placements: PublishingPlacement[];
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
