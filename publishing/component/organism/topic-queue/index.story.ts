import TopicQueue from '$stylist/publishing/component/organism/topic-queue/index.svelte';
import { PUBLISHING_SAMPLE } from '$stylist/publishing/const/record/publishing-sample';
import type { RecipeTopicQueue } from '$stylist/publishing/interface/recipe/topic-queue';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Topic queue of ideas waiting for the content plan. */
export default {
	component: TopicQueue,
	title: 'TopicQueue',
	description: 'Topic queue of ideas waiting for the content plan.',
	args: {
		ideas: PUBLISHING_SAMPLE.ideas,
		topics: PUBLISHING_SAMPLE.contentPlan.topics
	},
	controls: {
		ideas: {
			type: 'json',
			label: 'Ideas',
			description: 'Ideas with priority and date.',
			example: [{ id: '', title: '', added: '2027-01-01' }]
		},
		topics: {
			type: 'json',
			label: 'Topics',
			description: 'Topic titles.',
			example: [{ id: '', title: '' }]
		},
		limit: { type: 'number', label: 'Limit', description: 'Show at most this many ideas.' },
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
		'Top two': { limit: 2 },
		'Typical topic names': { topics: undefined },
		Empty: { ideas: [] }
	}
} satisfies ContractStory<RecipeTopicQueue>;
