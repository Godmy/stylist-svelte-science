import PublishingCadence from '$stylist/publishing/component/organism/publishing-cadence/index.svelte';
import { PUBLISHING_SAMPLE } from '$stylist/publishing/const/record/publishing-sample';
import type { RecipePublishingCadence } from '$stylist/publishing/interface/recipe/publishing-cadence';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Channel regularity on ScaleLayout: planned releases against the media plan frequency. */
export default {
	component: PublishingCadence,
	title: 'PublishingCadence',
	description:
		'Channel regularity on ScaleLayout: planned releases against the media plan frequency.',
	args: {
		mediaPlan: PUBLISHING_SAMPLE.mediaPlan,
		placements: PUBLISHING_SAMPLE.placements
	},
	controls: {
		mediaPlan: {
			type: 'json',
			label: 'Media plan',
			description: 'Channels with frequency and period.',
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
		placements: {
			type: 'json',
			label: 'Placements',
			description: 'Channel versions with dates.',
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
		'Nothing planned': { placements: [] }
	}
} satisfies ContractStory<RecipePublishingCadence>;
