<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_MARKETING_STP_ZONE } from '$stylist/marketing/const/array/stp-zone';
	import { MARKETING_STP_SEGMENTATION_MESSAGE } from '$stylist/marketing/const/record/stp-segmentation-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeStpSegmentation } from '$stylist/marketing/interface/recipe/stp-segmentation';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		direction = 'row'
	}: RecipeStpSegmentation = $props();
	const t = useMessage(MARKETING_STP_SEGMENTATION_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_MARKETING_STP_ZONE, entries, t, { positioning: 'accent' })
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-stp-segmentation', className].filter(Boolean).join(' ')}
>
	<FlowLayout {blocks} {direction} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={MARKETING_CONTENT}
			family="stp-segmentation"
			labels={createFrameworkLabelRecord(TOKEN_MARKETING_STP_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
