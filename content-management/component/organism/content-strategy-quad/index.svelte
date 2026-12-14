<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_CONTENT_MANAGEMENT_CONTENT_STRATEGY_QUAD_ZONE } from '$stylist/content-management/const/array/content-strategy-quad-zone';
	import { CONTENT_MANAGEMENT_CONTENT_STRATEGY_QUAD_MESSAGE } from '$stylist/content-management/const/record/content-strategy-quad-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeContentStrategyQuad } from '$stylist/content-management/interface/recipe/content-strategy-quad';

	let {
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeContentStrategyQuad = $props();
	const t = useMessage(CONTENT_MANAGEMENT_CONTENT_STRATEGY_QUAD_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_CONTENT_MANAGEMENT_CONTENT_STRATEGY_QUAD_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['content-management-content-strategy-quad', className].filter(Boolean).join(' ')}
>
	<MatrixLayout
		{blocks}
		columns={2}
		rowLabels={[t('contentSide'), t('peopleSide')]}
		empty={t('empty')}
		{block}
	/>
</FrameworkPanel>
