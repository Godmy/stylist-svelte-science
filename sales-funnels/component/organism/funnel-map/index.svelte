<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { SALES_FUNNELS_CONTENT } from '$stylist/sales-funnels/const/record/sales-funnels-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { mergeFrameworkBlockValues } from '$stylist/marketing/function/merge/framework-block-values';
	import { TOKEN_SALES_FUNNELS_FUNNEL_MAP_ZONE } from '$stylist/sales-funnels/const/array/funnel-map-zone';
	import { SALES_FUNNELS_FUNNEL_MAP_MESSAGE } from '$stylist/sales-funnels/const/record/funnel-map-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeFunnelMap } from '$stylist/sales-funnels/interface/recipe/funnel-map';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		values
	}: RecipeFunnelMap = $props();
	const t = useMessage(SALES_FUNNELS_FUNNEL_MAP_MESSAGE);
	const blocks = $derived(
		mergeFrameworkBlockValues(
			createMarketingFrameworkBlocks(TOKEN_SALES_FUNNELS_FUNNEL_MAP_ZONE, entries, t),
			values
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['sales-funnels-funnel-map', className].filter(Boolean).join(' ')}
>
	<FlowLayout {blocks} variant="funnel" empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={SALES_FUNNELS_CONTENT}
			family="funnel-map"
			labels={createFrameworkLabelRecord(TOKEN_SALES_FUNNELS_FUNNEL_MAP_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
