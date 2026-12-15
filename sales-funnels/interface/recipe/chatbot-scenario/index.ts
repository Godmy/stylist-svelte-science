import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { LayoutFrameworkLink } from '$stylist/layout/type/object/framework-link';

/** Chatbot scenario on GraphLayout: Bot replies branching on the user’s answers. */
export interface RecipeChatbotScenario extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			/** Steps of the scenario. */
			steps: LayoutFrameworkBlock[];
			/** Transitions between steps with conditions and delays. */
			links: LayoutFrameworkLink[];
			title?: string;
			description?: string;
			/** Custom step rendering; FrameworkBlock when omitted. */
			block?: Snippet<[LayoutFrameworkBlock, number]>;
			class?: string;
		}
	]
> {}
