<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { COPYWRITING_CONTENT } from '$stylist/copywriting/const/record/copywriting-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_COPYWRITING_SALES_PAGE_STRUCTURE_ZONE } from '$stylist/copywriting/const/array/sales-page-structure-zone';
	import { COPYWRITING_SALES_PAGE_STRUCTURE_MESSAGE } from '$stylist/copywriting/const/record/sales-page-structure-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeSalesPageStructure } from '$stylist/copywriting/interface/recipe/sales-page-structure';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeSalesPageStructure = $props();
	const t = useMessage(COPYWRITING_SALES_PAGE_STRUCTURE_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_COPYWRITING_SALES_PAGE_STRUCTURE_ZONE, entries, t, {
			offer: 'accent',
			callToAction: 'accent'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['copywriting-sales-page-structure', className].filter(Boolean).join(' ')}
>
	<FlowLayout {blocks} direction="column" empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={COPYWRITING_CONTENT}
			family="sales-page-structure"
			labels={createFrameworkLabelRecord(TOKEN_COPYWRITING_SALES_PAGE_STRUCTURE_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
