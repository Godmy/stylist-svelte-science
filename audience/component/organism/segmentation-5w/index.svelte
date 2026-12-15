<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_AUDIENCE_SEGMENTATION_5W_ZONE } from '$stylist/audience/const/array/segmentation-5w-zone';
	import { AUDIENCE_SEGMENTATION_5W_MESSAGE } from '$stylist/audience/const/record/segmentation-5w-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeSegmentation5w } from '$stylist/audience/interface/recipe/segmentation-5w';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		subject
	}: RecipeSegmentation5w = $props();
	const t = useMessage(AUDIENCE_SEGMENTATION_5W_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_AUDIENCE_SEGMENTATION_5W_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-segmentation-5w', className].filter(Boolean).join(' ')}
>
	<RadialLayout
		{blocks}
		shape="polygon"
		centerTitle={subject ?? t('center')}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={AUDIENCE_CONTENT}
			family="segmentation-5w"
			labels={createFrameworkLabelRecord(TOKEN_AUDIENCE_SEGMENTATION_5W_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
