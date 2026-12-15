import SegmentProductMatrix from '$stylist/audience/component/organism/segment-product-matrix/index.svelte';
import type { RecipeSegmentProductMatrix } from '$stylist/audience/interface/recipe/segment-product-matrix';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Segment × product matrix on MatrixLayout. */
export default {
	component: SegmentProductMatrix,
	title: 'SegmentProductMatrix',
	description:
		'Segment × product matrix on MatrixLayout. Which product serves which segment: the core offer, growth bets and gaps.',
	args: {
		segments: [
			{ id: 'freelancers', title: 'Freelancers' },
			{ id: 'studios', title: 'Design studios' },
			{ id: 'enterprise', title: 'Enterprise teams' }
		],
		products: [
			{ id: 'basic', title: 'Basic plan' },
			{ id: 'team', title: 'Team plan' },
			{ id: 'onboarding', title: 'Onboarding service' }
		],
		cells: {
			freelancers: {
				basic: { fit: 'core', items: ['Cheap start, one seat'], value: '61%' },
				team: { fit: 'none' }
			},
			studios: {
				basic: { fit: 'growth', items: ['Trial for small studios'] },
				team: { fit: 'core', items: ['Shared libraries'], value: '28%' },
				onboarding: { fit: 'growth', items: ['Template setup'] }
			},
			enterprise: {
				team: { fit: 'growth', items: ['Needs SSO first'] },
				onboarding: { fit: 'core', items: ['Migration and training'], value: '11%' }
			}
		}
	},
	controls: {
		segments: {
			type: 'json',
			label: 'Segments',
			description: 'Rows.',
			example: [{ id: '', title: '' }]
		},
		products: {
			type: 'json',
			label: 'Products',
			description: 'Columns.',
			example: [{ id: '', title: '' }]
		},
		cells: {
			type: 'json',
			label: 'Cells',
			description: 'Segment id → product id → { fit: core | growth | none, items, value }.',
			example: { segment: { product: { fit: 'core', items: [''] } } }
		},
		guide: {
			type: 'boolean',
			label: 'Guide',
			description: 'Show the reference and practice notes.'
		},
		title: { type: 'text', label: 'Title', description: 'Overrides the framework name.' },
		description: {
			type: 'text',
			label: 'Description',
			description: 'Overrides the framework note.'
		},
		class: { type: 'text', label: 'Class', description: 'Extra classes on the section.' }
	},
	presets: {
		'No cells': { cells: {} },
		'One product': { products: [{ id: 'basic', title: 'Basic plan' }] }
	}
} satisfies ContractStory<RecipeSegmentProductMatrix>;
