import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
import type { RecipeFrameworkPanel } from '$stylist/marketing/interface/recipe/framework-panel';
import type { ContractStory } from '$stylist/html/interface/contract/story';

/** Section of a marketing framework: an h3 heading names the region, a note explains it. */
export default {
	component: FrameworkPanel,
	title: 'FrameworkPanel',
	description: 'Labelled section around a framework layout; the heading names the region.',
	args: {
		title: 'SWOT analysis',
		description: 'Internal strengths and weaknesses against external opportunities and threats.'
	},
	controls: {
		title: { type: 'text', label: 'Title' },
		description: { type: 'text', label: 'Description' },
		class: { type: 'text', label: 'Class' }
	},
	presets: {
		'Without note': { description: undefined }
	},
	content: [
		{
			kind: 'element',
			tag: 'div',
			attrs: { style: 'border: 1px dashed var(--color-border-primary); padding: var(--space-4);' },
			children: [{ kind: 'text', value: 'Framework layout' }]
		}
	]
} satisfies ContractStory<RecipeFrameworkPanel>;
