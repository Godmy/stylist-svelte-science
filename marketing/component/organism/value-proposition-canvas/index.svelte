<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import CanvasLayout from '$stylist/layout/component/organism/canvas-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_MARKETING_VALUE_PROPOSITION_ZONE } from '$stylist/marketing/const/array/value-proposition-zone';
	import { TOKEN_MARKETING_VALUE_PROPOSITION_AREA } from '$stylist/marketing/const/array/value-proposition-area';
	import { MARKETING_VALUE_PROPOSITION_CANVAS_MESSAGE } from '$stylist/marketing/const/record/value-proposition-canvas-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeValuePropositionCanvas } from '$stylist/marketing/interface/recipe/value-proposition-canvas';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeValuePropositionCanvas = $props();
	const t = useMessage(MARKETING_VALUE_PROPOSITION_CANVAS_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_MARKETING_VALUE_PROPOSITION_ZONE, entries, t, {
			productsServices: 'accent',
			gainCreators: 'positive',
			painRelievers: 'positive',
			gains: 'positive',
			pains: 'negative'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-value-proposition-canvas', className].filter(Boolean).join(' ')}
>
	<CanvasLayout
		{blocks}
		areas={[...TOKEN_MARKETING_VALUE_PROPOSITION_AREA]}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={MARKETING_CONTENT}
			family="value-proposition-canvas"
			labels={createFrameworkLabelRecord(TOKEN_MARKETING_VALUE_PROPOSITION_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
