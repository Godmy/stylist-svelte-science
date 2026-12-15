import CustomerAvatar from '$stylist/audience/component/organism/customer-avatar/index.svelte';
import type { RecipeCustomerAvatar } from '$stylist/audience/interface/recipe/customer-avatar';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Customer avatar on MatrixLayout. */
export default {
	component: CustomerAvatar,
	title: 'CustomerAvatar',
	description:
		'Customer avatar on MatrixLayout. One typical customer in detail: who they are, what they want, what stops them and what makes them act.',
	args: {
		entries: {
			profile: ['Anna, 34, marketing manager at a 50-person SaaS company'],
			context: ['Works from home twice a week, plans on Mondays'],
			goals: ['Show the marketing return to the CEO'],
			desires: ['One report instead of five tools'],
			pains: ['Spends every Friday collecting data by hand'],
			fears: ['Buying a tool nobody on the team will use'],
			objections: ['We already pay for analytics'],
			triggers: ['Quarterly board meeting'],
			channels: ['LinkedIn', 'Marketing podcasts', 'Peers in a Slack community']
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				profile: ['']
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
			entries: {}
		}
	}
} satisfies ContractStory<RecipeCustomerAvatar>;
