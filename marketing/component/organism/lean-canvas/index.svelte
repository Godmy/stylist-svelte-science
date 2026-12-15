<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import CanvasLayout from '$stylist/layout/component/organism/canvas-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_MARKETING_LEAN_CANVAS_ZONE } from '$stylist/marketing/const/array/lean-canvas-zone';
	import { TOKEN_MARKETING_LEAN_CANVAS_AREA } from '$stylist/marketing/const/array/lean-canvas-area';
	import { MARKETING_LEAN_CANVAS_MESSAGE } from '$stylist/marketing/const/record/lean-canvas-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeLeanCanvas } from '$stylist/marketing/interface/recipe/lean-canvas';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeLeanCanvas = $props();
	const t = useMessage(MARKETING_LEAN_CANVAS_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_MARKETING_LEAN_CANVAS_ZONE, entries, t, {
			uniqueValueProposition: 'accent',
			costStructure: 'negative',
			revenueStreams: 'positive'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-lean-canvas', className].filter(Boolean).join(' ')}
>
	<CanvasLayout {blocks} areas={[...TOKEN_MARKETING_LEAN_CANVAS_AREA]} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={MARKETING_CONTENT}
			family="lean-canvas"
			labels={createFrameworkLabelRecord(TOKEN_MARKETING_LEAN_CANVAS_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
