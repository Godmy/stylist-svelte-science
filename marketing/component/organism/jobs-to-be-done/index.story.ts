import JobsToBeDone from '$stylist/marketing/component/organism/jobs-to-be-done/index.svelte';
import type { RecipeJobsToBeDone } from '$stylist/marketing/interface/recipe/jobs-to-be-done';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Job stories on CardsLayout: situation, motivation, outcome. */
export default {
	component: JobsToBeDone,
	title: 'JobsToBeDone',
	description: 'Job stories on CardsLayout: situation, motivation, outcome.',
	args: {
		columns: 2,
		jobs: [
			{
				id: 'report',
				situation: 'the month ends',
				motivation: 'collect results from every channel',
				outcome: 'show the CEO what worked',
				kind: 'functional'
			},
			{
				id: 'calm',
				situation: 'a campaign underperforms',
				motivation: 'see the cause quickly',
				outcome: 'feel in control',
				kind: 'emotional'
			}
		]
	},
	controls: {
		jobs: {
			type: 'json',
			label: 'Jobs',
			example: [
				{
					id: '',
					situation: '',
					motivation: '',
					outcome: '',
					kind: 'functional'
				}
			]
		},
		columns: {
			type: 'range',
			label: 'Columns',
			min: 1,
			max: 4,
			step: 1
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
		Single: {
			columns: 1
		}
	}
} satisfies ContractStory<RecipeJobsToBeDone>;
