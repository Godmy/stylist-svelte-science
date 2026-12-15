import MomTestInterview from '$stylist/audience/component/organism/mom-test-interview/index.svelte';
import type { RecipeMomTestInterview } from '$stylist/audience/interface/recipe/mom-test-interview';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Customer interview (The Mom Test) on StructuredTextEditor. */
export default {
	component: MomTestInterview,
	title: 'MomTestInterview',
	description:
		'Customer interview (The Mom Test) on StructuredTextEditor. Questions about past behaviour instead of opinions and promises about the future.',
	args: {
		values: {
			goal: 'Learn how marketers build monthly reports today and what it costs them.',
			context: 'Tell me about the last time you prepared the monthly report.',
			problem: 'What was the hardest part? Why?',
			solution: 'What do you use for it now? What else have you tried?',
			cost: 'How many hours did it take last month?',
			commitment: 'Could you show me the actual report next week?'
		}
	},
	controls: {
		values: {
			type: 'json',
			label: 'Values',
			description: 'Text by block.',
			example: {
				goal: ''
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
		Empty: {
			values: {}
		}
	}
} satisfies ContractStory<RecipeMomTestInterview>;
