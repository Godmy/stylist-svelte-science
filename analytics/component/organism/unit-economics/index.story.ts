import UnitEconomics from '$stylist/analytics/component/organism/unit-economics/index.svelte';
import type { RecipeUnitEconomics } from '$stylist/analytics/interface/recipe/unit-economics';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Unit economics on MetricCalculator. */
export default {
	component: UnitEconomics,
	title: 'UnitEconomics',
	description:
		'Unit economics on MetricCalculator. Lifetime value, LTV/CAC and payback of a paying customer.',
	args: {
		values: {}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Initial inputs by id.',
			example: {
				arppu: 2000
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
				arppu: 4000,
				margin: 140
			}
		}
	}
} satisfies ContractStory<RecipeUnitEconomics>;
