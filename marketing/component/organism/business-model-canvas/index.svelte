<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import CanvasLayout from '$stylist/layout/component/organism/canvas-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_MARKETING_BUSINESS_MODEL_ZONE } from '$stylist/marketing/const/array/business-model-zone';
	import { TOKEN_MARKETING_BUSINESS_MODEL_AREA } from '$stylist/marketing/const/array/business-model-area';
	import { MARKETING_BUSINESS_MODEL_CANVAS_MESSAGE } from '$stylist/marketing/const/record/business-model-canvas-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeBusinessModelCanvas } from '$stylist/marketing/interface/recipe/business-model-canvas';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeBusinessModelCanvas = $props();
	const t = useMessage(MARKETING_BUSINESS_MODEL_CANVAS_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_MARKETING_BUSINESS_MODEL_ZONE, entries, t, {
			valuePropositions: 'accent',
			costStructure: 'negative',
			revenueStreams: 'positive'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-business-model-canvas', className].filter(Boolean).join(' ')}
>
	<CanvasLayout
		{blocks}
		areas={[...TOKEN_MARKETING_BUSINESS_MODEL_AREA]}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={MARKETING_CONTENT}
			family="business-model-canvas"
			labels={createFrameworkLabelRecord(TOKEN_MARKETING_BUSINESS_MODEL_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
