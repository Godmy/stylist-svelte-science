import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { AudienceCustomerJourneyStage } from '$stylist/audience/type/object/customer-journey-stage';
import type { TokenAudienceCustomerJourneyRow } from '$stylist/audience/type/alias/customer-journey-row';

/** Customer journey map on MatrixLayout: stages as columns, actions, touchpoints, thoughts, emotions, pains and opportunities as rows. */
export interface RecipeCustomerJourneyMap extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			/** Columns: stages of the journey with the entries of every row. */
			stages: AudienceCustomerJourneyStage[];
			/** Rows to show, in order; all six when omitted. */
			rows?: TokenAudienceCustomerJourneyRow[];
			title?: string;
			description?: string;
			/** Custom cell rendering; FrameworkBlock when omitted. */
			block?: Snippet<[LayoutFrameworkBlock, number]>;
			class?: string;
		}
	]
> {}
