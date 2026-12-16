import ContentPlan from '$stylist/publishing/component/organism/content-plan/index.svelte';
import { PUBLISHING_SAMPLE } from '$stylist/publishing/const/record/publishing-sample';
import type { RecipeContentPlan } from '$stylist/publishing/interface/recipe/content-plan';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Content plan as a table with the five answers of every item. */
export default {
	component: ContentPlan,
	title: 'ContentPlan',
	description: 'Content plan as a table with the five answers of every item.',
	args: {
		contentPlan: PUBLISHING_SAMPLE.contentPlan,
		mediaPlan: PUBLISHING_SAMPLE.mediaPlan
	},
	controls: {
		contentPlan: {
			type: 'json',
			label: 'Content plan',
			description: 'Topics, rubrics, items.',
			example: { id: '', mediaPlan: '', topics: [], rubrics: [], items: [] }
		},
		mediaPlan: {
			type: 'json',
			label: 'Media plan',
			description: 'Goals, audiences, channels the items refer to.',
			example: {
				id: '',
				title: '',
				start: '2027-01-01',
				end: '2027-03-31',
				goals: [],
				audiences: [],
				channels: []
			}
		},
		guide: {
			type: 'boolean',
			label: 'Guide',
			description: 'Show the reference and practice notes.'
		},
		title: { type: 'text', label: 'Title', description: 'Overrides the component name.' },
		description: { type: 'text', label: 'Description', description: 'Overrides the note.' },
		class: { type: 'text', label: 'Class', description: 'Extra classes on the section.' }
	},
	presets: {
		'Without a media plan': { mediaPlan: undefined },
		Empty: { contentPlan: { ...PUBLISHING_SAMPLE.contentPlan, items: [] } }
	}
} satisfies ContractStory<RecipeContentPlan>;
