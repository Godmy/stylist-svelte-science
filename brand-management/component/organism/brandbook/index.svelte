<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { BRAND_MANAGEMENT_CONTENT } from '$stylist/brand-management/const/record/brand-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_BRAND_MANAGEMENT_BRANDBOOK_ZONE } from '$stylist/brand-management/const/array/brandbook-zone';
	import { BRAND_MANAGEMENT_BRANDBOOK_MESSAGE } from '$stylist/brand-management/const/record/brandbook-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeBrandbook } from '$stylist/brand-management/interface/recipe/brandbook';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeBrandbook = $props();
	const t = useMessage(BRAND_MANAGEMENT_BRANDBOOK_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_BRAND_MANAGEMENT_BRANDBOOK_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['brand-management-brandbook', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={4} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={BRAND_MANAGEMENT_CONTENT}
			family="brandbook"
			labels={createFrameworkLabelRecord(TOKEN_BRAND_MANAGEMENT_BRANDBOOK_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
