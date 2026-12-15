<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_MARKETING_MIX_4P_ZONE } from '$stylist/marketing/const/array/marketing-mix-4p-zone';
	import { MARKETING_MARKETING_MIX_4P_MESSAGE } from '$stylist/marketing/const/record/marketing-mix-4p-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeMarketingMix4p } from '$stylist/marketing/interface/recipe/marketing-mix-4p';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		offer
	}: RecipeMarketingMix4p = $props();
	const t = useMessage(MARKETING_MARKETING_MIX_4P_MESSAGE);
	const blocks = $derived(createMarketingFrameworkBlocks(TOKEN_MARKETING_MIX_4P_ZONE, entries, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-marketing-mix-4p', className].filter(Boolean).join(' ')}
>
	<RadialLayout
		{blocks}
		shape="wheel"
		centerTitle={offer ?? t('center')}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={MARKETING_CONTENT}
			family="marketing-mix-4p"
			labels={createFrameworkLabelRecord(TOKEN_MARKETING_MIX_4P_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
