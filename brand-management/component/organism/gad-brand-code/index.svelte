<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_BRAND_MANAGEMENT_GAD_BRAND_CODE_ZONE } from '$stylist/brand-management/const/array/gad-brand-code-zone';
	import { BRAND_MANAGEMENT_GAD_BRAND_CODE_MESSAGE } from '$stylist/brand-management/const/record/gad-brand-code-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeGadBrandCode } from '$stylist/brand-management/interface/recipe/gad-brand-code';

	let {
		entries,
		title,
		description,
		block,
		class: className = '',
		subject
	}: RecipeGadBrandCode = $props();
	const t = useMessage(BRAND_MANAGEMENT_GAD_BRAND_CODE_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_BRAND_MANAGEMENT_GAD_BRAND_CODE_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['brand-management-gad-brand-code', className].filter(Boolean).join(' ')}
>
	<RadialLayout
		{blocks}
		shape="wheel"
		centerTitle={subject ?? t('center')}
		empty={t('empty')}
		{block}
	/>
</FrameworkPanel>
