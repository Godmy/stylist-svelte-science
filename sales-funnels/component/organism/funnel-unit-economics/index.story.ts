import FunnelUnitEconomics from '$stylist/sales-funnels/component/organism/funnel-unit-economics/index.svelte';
import type { RecipeFunnelUnitEconomics } from '$stylist/sales-funnels/interface/recipe/funnel-unit-economics';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Funnel unit economics on MetricCalculator. */
export default {
	component: FunnelUnitEconomics,
	title: 'FunnelUnitEconomics',
	description:
		'Funnel unit economics on MetricCalculator. From traffic and conversions to customer cost and return on marketing.',
	args: {
		values: {}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Initial inputs by id.',
			example: {
				visitors: 10000
			}
		},
		title: {
			type: 'text',
			label: 'Title',
			description: 'Overrides the framework name.'
		},
		description: {
			type: 'text',
			label: 'Description',
			description: 'Overrides the framework note.'
		},
		class: {
			type: 'text',
			label: 'Class',
			description: 'Extra classes on the section.'
		}
	},
	presets: {
		Doubled: {
			values: {
				visitors: 20000,
				leadRate: 10
			}
		}
	}
} satisfies ContractStory<RecipeFunnelUnitEconomics>;
