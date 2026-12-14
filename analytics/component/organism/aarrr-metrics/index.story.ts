import AarrrMetrics from '$stylist/analytics/component/organism/aarrr-metrics/index.svelte';
import type { RecipeAarrrMetrics } from '$stylist/analytics/interface/recipe/aarrr-metrics';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** AARRR pirate metrics on FlowLayout. */
export default {
	component: AarrrMetrics,
	title: 'AarrrMetrics',
	description:
		'AARRR pirate metrics on FlowLayout. Acquisition, activation, retention, referral, revenue with their numbers.',
	args: {
		entries: {
			acquisition: ['Acquisition: example'],
			activation: ['Activation: example'],
			retention: ['Retention: example']
		},
		values: {
			acquisition: '10000',
			activation: '4000',
			retention: '1600',
			referral: '640',
			revenue: '256'
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				acquisition: ['']
			}
		},
		values: {
			type: 'json',
			label: 'Values',
			description: 'Metric by zone.',
			example: {
				acquisition: ''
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
		},
		'Without metrics': {
			values: {}
		}
	}
} satisfies ContractStory<RecipeAarrrMetrics>;
