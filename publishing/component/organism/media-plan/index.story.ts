import MediaPlan from '$stylist/publishing/component/organism/media-plan/index.svelte';
import { PUBLISHING_SAMPLE } from '$stylist/publishing/const/record/publishing-sample';
import type { RecipeMediaPlan } from '$stylist/publishing/interface/recipe/media-plan';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Media plan on CardsLayout: goals, audiences and channels with frequency and metrics. */
export default {
	component: MediaPlan,
	title: 'MediaPlan',
	description:
		'Media plan on CardsLayout: goals, audiences and channels with frequency and metrics.',
	args: {
		mediaPlan: PUBLISHING_SAMPLE.mediaPlan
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
		columns: {
			type: 'number',
			label: 'Columns',
			description: 'Cards per row at the widest breakpoint.'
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
		'Two columns': { columns: 2 },
		'Without channels': { mediaPlan: { ...PUBLISHING_SAMPLE.mediaPlan, channels: [] } }
	}
} satisfies ContractStory<RecipeMediaPlan>;
