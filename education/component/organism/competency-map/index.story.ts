import CompetencyMap from '$stylist/education/component/organism/competency-map/index.svelte';
import type { RecipeCompetencyMap } from '$stylist/education/interface/recipe/competency-map';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Competency map on ScaleLayout. */
export default {
	component: CompetencyMap,
	title: 'CompetencyMap',
	description:
		'Competency map on ScaleLayout. Current level of each competency on a five-level scale.',
	args: {
		items: [
			{
				id: 'analytics',
				label: 'Analytics',
				value: 4,
				hint: 'Target: 5'
			},
			{
				id: 'communication',
				label: 'Communication',
				value: 3
			},
			{
				id: 'leadership',
				label: 'Leadership',
				value: 2,
				hint: 'Target: 4'
			}
		]
	},
	controls: {
		items: {
			type: 'json',
			label: 'Items',
			description: 'Rated items.',
			example: [
				{
					id: '',
					label: '',
					value: 0
				}
			]
		},
		max: {
			type: 'number',
			label: 'Max',
			description: 'Top of the scale.'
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
		Empty: {
			items: []
		}
	}
} satisfies ContractStory<RecipeCompetencyMap>;
