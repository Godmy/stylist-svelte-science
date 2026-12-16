import Publication from '$stylist/publishing/component/organism/publication/index.svelte';
import { PUBLISHING_SAMPLE } from '$stylist/publishing/const/record/publishing-sample';
import type { RecipePublication } from '$stylist/publishing/interface/recipe/publication';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Publication with its media, sources and channel placements. */
export default {
	component: Publication,
	title: 'Publication',
	description: 'Publication with its media, sources and channel placements.',
	args: {
		publication: PUBLISHING_SAMPLE.publications[0]!,
		placements: PUBLISHING_SAMPLE.placements,
		channels: PUBLISHING_SAMPLE.mediaPlan.channels
	},
	controls: {
		publication: {
			type: 'json',
			label: 'Publication',
			description: 'The material.',
			example: { id: '', title: '', status: 'draft' }
		},
		placements: {
			type: 'json',
			label: 'Placements',
			description: 'Channel versions.',
			example: []
		},
		channels: {
			type: 'json',
			label: 'Channels',
			description: 'Channel titles.',
			example: [{ id: '', title: '', kind: 'blog' }]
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
		'Not placed': { placements: [] },
		Draft: { publication: { id: 'draft', title: 'Compact air fryers compared', status: 'draft' } }
	}
} satisfies ContractStory<RecipePublication>;
