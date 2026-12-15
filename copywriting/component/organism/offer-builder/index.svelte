<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { COPYWRITING_CONTENT } from '$stylist/copywriting/const/record/copywriting-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_COPYWRITING_OFFER_BUILDER_ZONE } from '$stylist/copywriting/const/array/offer-builder-zone';
	import { COPYWRITING_OFFER_BUILDER_MESSAGE } from '$stylist/copywriting/const/record/offer-builder-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeOfferBuilder } from '$stylist/copywriting/interface/recipe/offer-builder';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeOfferBuilder = $props();
	const t = useMessage(COPYWRITING_OFFER_BUILDER_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_COPYWRITING_OFFER_BUILDER_ZONE, entries, t, {
			guarantee: 'positive',
			deadline: 'accent'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['copywriting-offer-builder', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={3} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={COPYWRITING_CONTENT}
			family="offer-builder"
			labels={createFrameworkLabelRecord(TOKEN_COPYWRITING_OFFER_BUILDER_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
