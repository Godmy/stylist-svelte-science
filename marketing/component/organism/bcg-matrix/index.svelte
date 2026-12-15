<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { mergeBcgEntries } from '$stylist/marketing/function/merge/bcg-entries';
	import { TOKEN_MARKETING_BCG_ZONE } from '$stylist/marketing/const/array/bcg-zone';
	import { MARKETING_BCG_MATRIX_MESSAGE } from '$stylist/marketing/const/record/bcg-matrix-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeBcgMatrix } from '$stylist/marketing/interface/recipe/bcg-matrix';

	let {
		guide = true,
		entries,
		products = [],
		shareThreshold = 1,
		growthThreshold = 10,
		title,
		description,
		block,
		class: className = ''
	}: RecipeBcgMatrix = $props();
	const t = useMessage(MARKETING_BCG_MATRIX_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(
			TOKEN_MARKETING_BCG_ZONE,
			mergeBcgEntries(entries, products, shareThreshold, growthThreshold),
			t,
			{ star: 'accent', cow: 'positive', dog: 'negative' }
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-bcg-matrix', className].filter(Boolean).join(' ')}
>
	<MatrixLayout
		{blocks}
		columns={2}
		rowLabels={[t('highGrowth'), t('lowGrowth')]}
		columnLabels={[t('highShare'), t('lowShare')]}
		aria-label={`${t('marketGrowth')} × ${t('marketShare')}`}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={MARKETING_CONTENT}
			family="bcg-matrix"
			labels={createFrameworkLabelRecord(TOKEN_MARKETING_BCG_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
