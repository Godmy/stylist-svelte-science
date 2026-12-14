import TypeScale from '$stylist/visual-design/component/organism/type-scale/index.svelte';
import type { RecipeTypeScale } from '$stylist/visual-design/interface/recipe/type-scale';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Type scale on MetricCalculator. */
export default {
	component: TypeScale,
	title: 'TypeScale',
	description: 'Type scale on MetricCalculator. Font sizes from a base size and a modular ratio.',
	args: {
		values: {}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Initial inputs by id.',
			example: {
				base: 16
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
				base: 32,
				ratio: 2.5
			}
		}
	}
} satisfies ContractStory<RecipeTypeScale>;
