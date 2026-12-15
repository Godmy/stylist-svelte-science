<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { BRAND_MANAGEMENT_CONTENT } from '$stylist/brand-management/const/record/brand-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import PyramidLayout from '$stylist/layout/component/organism/pyramid-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_BRAND_MANAGEMENT_KELLER_BRAND_PYRAMID_ZONE } from '$stylist/brand-management/const/array/keller-brand-pyramid-zone';
	import { BRAND_MANAGEMENT_KELLER_BRAND_PYRAMID_MESSAGE } from '$stylist/brand-management/const/record/keller-brand-pyramid-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeKellerBrandPyramid } from '$stylist/brand-management/interface/recipe/keller-brand-pyramid';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeKellerBrandPyramid = $props();
	const t = useMessage(BRAND_MANAGEMENT_KELLER_BRAND_PYRAMID_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_BRAND_MANAGEMENT_KELLER_BRAND_PYRAMID_ZONE, entries, t, {
			resonance: 'accent'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['brand-management-keller-brand-pyramid', className].filter(Boolean).join(' ')}
>
	<PyramidLayout {blocks} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={BRAND_MANAGEMENT_CONTENT}
			family="keller-brand-pyramid"
			labels={createFrameworkLabelRecord(TOKEN_BRAND_MANAGEMENT_KELLER_BRAND_PYRAMID_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
