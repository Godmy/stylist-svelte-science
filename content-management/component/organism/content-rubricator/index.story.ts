import ContentRubricator from '$stylist/content-management/component/organism/content-rubricator/index.svelte';
import type { RecipeContentRubricator } from '$stylist/content-management/interface/recipe/content-rubricator';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Content rubricator on CardsLayout. */
export default {
	component: ContentRubricator,
	title: 'ContentRubricator',
	description: 'Content rubricator on CardsLayout. Rubrics with their goal, formats and frequency.',
	args: {
		rubrics: [
			{
				id: 'cases',
				title: 'Client cases',
				goal: 'Proof',
				formats: ['Long read', 'Video'],
				frequency: 'Twice a month'
			},
			{
				id: 'tips',
				title: 'Quick tips',
				goal: 'Reach',
				formats: ['Carousel'],
				frequency: 'Weekly'
			}
		]
	},
	controls: {
		rubrics: {
			type: 'json',
			label: 'Rubrics',
			description: 'Items as cards.',
			example: [
				{
					id: '',
					title: ''
				}
			]
		},
		columns: {
			type: 'number',
			label: 'Columns',
			description: 'Columns at the widest breakpoint.'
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
		'One column': {
			columns: 1
		},
		Empty: {
			rubrics: []
		}
	}
} satisfies ContractStory<RecipeContentRubricator>;
