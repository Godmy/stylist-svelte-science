import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkEntries } from '$stylist/marketing/interface/slot/framework-entries';
import type { TOKEN_STORYTELLING_HEROS_JOURNEY_ZONE } from '$stylist/storytelling/const/array/heros-journey-zone';

/** Hero’s journey on RadialLayout: Twelve stages of the monomyth, clockwise. */
export interface RecipeHerosJourney extends ComputeIntersectAll<
	[
		SlotFrameworkEntries<(typeof TOKEN_STORYTELLING_HEROS_JOURNEY_ZONE)[number]>,
		{
			/** Title of the centre; the default centre name when omitted. */
			subject?: string;
		}
	]
> {}
