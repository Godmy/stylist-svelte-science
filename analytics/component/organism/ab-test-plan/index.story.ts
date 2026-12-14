import AbTestPlan from '$stylist/analytics/component/organism/ab-test-plan/index.svelte';
import type { RecipeAbTestPlan } from '$stylist/analytics/interface/recipe/ab-test-plan';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** A/B test plan on MetricCalculator. */
export default {
	component: AbTestPlan,
	title: 'AbTestPlan',
	description:
		'A/B test plan on MetricCalculator. Sample size and duration for 95% confidence and 80% power.',
	args: {
		values: {}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Initial inputs by id.',
			example: {
				baseline: 5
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
				baseline: 10,
				mde: 20
			}
		}
	}
} satisfies ContractStory<RecipeAbTestPlan>;
