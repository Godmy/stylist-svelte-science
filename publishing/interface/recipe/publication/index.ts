import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { PublishingPublication } from '$stylist/publishing/type/object/publication';
import type { PublishingPlacement } from '$stylist/publishing/type/object/placement';
import type { PublishingChannel } from '$stylist/publishing/type/object/channel';

/** Publication: the material — summary, text, media and sources — with its placements in channels and their results. */
export interface RecipePublication extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			publication: PublishingPublication;
			/** Placements of any publications; only those of this one are shown. */
			placements?: PublishingPlacement[];
			/** Channels of the media plan, to show channel titles instead of ids. */
			channels?: PublishingChannel[];
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
