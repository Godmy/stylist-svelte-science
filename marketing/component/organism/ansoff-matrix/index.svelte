<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_MARKETING_ANSOFF_ZONE } from '$stylist/marketing/const/array/ansoff-zone';
	import { MARKETING_ANSOFF_MATRIX_MESSAGE } from '$stylist/marketing/const/record/ansoff-matrix-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeAnsoffMatrix } from '$stylist/marketing/interface/recipe/ansoff-matrix';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeAnsoffMatrix = $props();
	const t = useMessage(MARKETING_ANSOFF_MATRIX_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_MARKETING_ANSOFF_ZONE, entries, t, {
			penetration: 'positive',
			diversification: 'negative'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-ansoff-matrix', className].filter(Boolean).join(' ')}
>
	<MatrixLayout
		{blocks}
		columns={2}
		rowLabels={[t('existingMarkets'), t('newMarkets')]}
		columnLabels={[t('existingProducts'), t('newProducts')]}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={MARKETING_CONTENT}
			family="ansoff-matrix"
			labels={createFrameworkLabelRecord(TOKEN_MARKETING_ANSOFF_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
