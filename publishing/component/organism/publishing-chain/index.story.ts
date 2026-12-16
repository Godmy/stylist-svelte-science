import PublishingChain from '$stylist/publishing/component/organism/publishing-chain/index.svelte';
import { PUBLISHING_SAMPLE } from '$stylist/publishing/const/record/publishing-sample';
import type { RecipePublishingChain } from '$stylist/publishing/interface/recipe/publishing-chain';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Publishing chain on FlowLayout: media plan → content plan → publications → placements. */
export default {
	component: PublishingChain,
	title: 'PublishingChain',
	description:
		'Publishing chain on FlowLayout: media plan → content plan → publications → placements.',
	args: {
		mediaPlan: PUBLISHING_SAMPLE.mediaPlan,
		contentPlan: PUBLISHING_SAMPLE.contentPlan,
		publications: PUBLISHING_SAMPLE.publications,
		placements: PUBLISHING_SAMPLE.placements
	},
	controls: {
		mediaPlan: {
			type: 'json',
			label: 'Media plan',
			description: 'Goals, audiences, channels.',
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
		contentPlan: {
			type: 'json',
			label: 'Content plan',
			description: 'Topics, rubrics, items.',
			example: { id: '', mediaPlan: '', topics: [], rubrics: [], items: [] }
		},
		publications: { type: 'json', label: 'Publications', description: 'Materials.', example: [] },
		placements: {
			type: 'json',
			label: 'Placements',
			description: 'Channel versions.',
			example: []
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
		'Only a media plan': { contentPlan: undefined, publications: [], placements: [] },
		Empty: { mediaPlan: undefined, contentPlan: undefined, publications: [], placements: [] }
	}
} satisfies ContractStory<RecipePublishingChain>;
