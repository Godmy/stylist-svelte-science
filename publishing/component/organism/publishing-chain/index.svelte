<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import { createPublishingChainBlocks } from '$stylist/publishing/function/create/publishing-chain-blocks';
	import { TOKEN_PUBLISHING_CHAIN_ZONE } from '$stylist/publishing/const/array/publishing-chain-zone';
	import { PUBLISHING_CONTENT } from '$stylist/publishing/const/record/publishing-content';
	import { PUBLISHING_PUBLISHING_CHAIN_MESSAGE } from '$stylist/publishing/const/record/publishing-chain-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipePublishingChain } from '$stylist/publishing/interface/recipe/publishing-chain';

	let {
		guide = true,
		mediaPlan,
		contentPlan,
		publications,
		placements,
		title,
		description,
		class: className = ''
	}: RecipePublishingChain = $props();
	const t = useMessage(PUBLISHING_PUBLISHING_CHAIN_MESSAGE);
	const blocks = $derived(
		createPublishingChainBlocks({ mediaPlan, contentPlan, publications, placements }, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['publishing-chain', className].filter(Boolean).join(' ')}
>
	<FlowLayout {blocks} empty={t('empty')} />
	{#if guide}
		<FrameworkGuide
			library={PUBLISHING_CONTENT}
			family="publishing-chain"
			labels={createFrameworkLabelRecord(TOKEN_PUBLISHING_CHAIN_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
