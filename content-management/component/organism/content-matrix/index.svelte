<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { CONTENT_MANAGEMENT_CONTENT } from '$stylist/content-management/const/record/content-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_CONTENT_MANAGEMENT_CONTENT_MATRIX_ZONE } from '$stylist/content-management/const/array/content-matrix-zone';
	import { CONTENT_MANAGEMENT_CONTENT_MATRIX_MESSAGE } from '$stylist/content-management/const/record/content-matrix-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeContentMatrix } from '$stylist/content-management/interface/recipe/content-matrix';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeContentMatrix = $props();
	const t = useMessage(CONTENT_MANAGEMENT_CONTENT_MATRIX_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_CONTENT_MANAGEMENT_CONTENT_MATRIX_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['content-management-content-matrix', className].filter(Boolean).join(' ')}
>
	<MatrixLayout
		{blocks}
		columns={2}
		columnLabels={[t('emotional'), t('rational')]}
		rowLabels={[t('awareness'), t('purchase')]}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={CONTENT_MANAGEMENT_CONTENT}
			family="content-matrix"
			labels={createFrameworkLabelRecord(TOKEN_CONTENT_MANAGEMENT_CONTENT_MATRIX_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
