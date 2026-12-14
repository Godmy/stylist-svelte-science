import FunnelMap from '$stylist/sales-funnels/component/organism/funnel-map/index.svelte';
import type { RecipeFunnelMap } from '$stylist/sales-funnels/interface/recipe/funnel-map';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Funnel map on FlowLayout. */
export default {
	component: FunnelMap,
	title: 'FunnelMap',
	description: 'Funnel map on FlowLayout. Stages from traffic to retention with their metrics.',
	args: {
		entries: {
			traffic: ['Traffic: example'],
			leadMagnet: ['Lead magnet: example'],
			tripwire: ['Tripwire: example']
		},
		values: {
			traffic: '10000',
			leadMagnet: '4000',
			tripwire: '1600',
			coreOffer: '640',
			upsell: '256',
			retention: '102'
		}
	},
	controls: {
		entries: {
			type: 'json',
			label: 'Entries',
			description: 'Entries by zone.',
			example: {
				traffic: ['']
			}
		},
		values: {
			type: 'json',
			label: 'Values',
			description: 'Metric by zone.',
			example: {
				traffic: ''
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
} satisfies ContractStory<RecipeFunnelMap>;
