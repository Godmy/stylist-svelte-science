<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { SALES_FUNNELS_CONTENT } from '$stylist/sales-funnels/const/record/sales-funnels-content';
	import GraphLayout from '$stylist/layout/component/organism/graph-layout/index.svelte';
	import { SALES_FUNNELS_MESSENGER_SEQUENCE_MESSAGE } from '$stylist/sales-funnels/const/record/messenger-sequence-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeMessengerSequence } from '$stylist/sales-funnels/interface/recipe/messenger-sequence';

	let {
		guide = true,
		steps,
		links,
		title,
		description,
		block,
		class: className = ''
	}: RecipeMessengerSequence = $props();
	const t = useMessage(SALES_FUNNELS_MESSENGER_SEQUENCE_MESSAGE);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['sales-funnels-messenger-sequence', className].filter(Boolean).join(' ')}
>
	<GraphLayout blocks={steps} {links} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide library={SALES_FUNNELS_CONTENT} family="messenger-sequence" />
	{/if}
</FrameworkPanel>
