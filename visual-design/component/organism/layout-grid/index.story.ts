import LayoutGrid from '$stylist/visual-design/component/organism/layout-grid/index.svelte';
import type { RecipeLayoutGrid } from '$stylist/visual-design/interface/recipe/layout-grid';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Layout grid on MetricCalculator. */
export default {
	component: LayoutGrid,
	title: 'LayoutGrid',
	description:
		'Layout grid on MetricCalculator. Column width from the container, columns, gutters and margins.',
	args: {
		values: {}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Initial inputs by id.',
			example: {
				width: 1280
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
				width: 2560,
				columns: 24
			}
		}
	}
} satisfies ContractStory<RecipeLayoutGrid>;
