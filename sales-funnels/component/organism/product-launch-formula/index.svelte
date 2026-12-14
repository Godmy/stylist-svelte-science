<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_SALES_FUNNELS_PRODUCT_LAUNCH_FORMULA_ZONE } from '$stylist/sales-funnels/const/array/product-launch-formula-zone';
	import { SALES_FUNNELS_PRODUCT_LAUNCH_FORMULA_MESSAGE } from '$stylist/sales-funnels/const/record/product-launch-formula-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeProductLaunchFormula } from '$stylist/sales-funnels/interface/recipe/product-launch-formula';

	let {
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeProductLaunchFormula = $props();
	const t = useMessage(SALES_FUNNELS_PRODUCT_LAUNCH_FORMULA_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_SALES_FUNNELS_PRODUCT_LAUNCH_FORMULA_ZONE, entries, t, {
			openCart: 'accent',
			closeCart: 'negative'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['sales-funnels-product-launch-formula', className].filter(Boolean).join(' ')}
>
	<FlowLayout {blocks} direction="column" empty={t('empty')} {block} />
</FrameworkPanel>
