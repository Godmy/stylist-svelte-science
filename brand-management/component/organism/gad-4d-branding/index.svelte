<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { BRAND_MANAGEMENT_CONTENT } from '$stylist/brand-management/const/record/brand-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_BRAND_MANAGEMENT_GAD_4D_BRANDING_ZONE } from '$stylist/brand-management/const/array/gad-4d-branding-zone';
	import { BRAND_MANAGEMENT_GAD_4D_BRANDING_MESSAGE } from '$stylist/brand-management/const/record/gad-4d-branding-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeGad4dBranding } from '$stylist/brand-management/interface/recipe/gad-4d-branding';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		subject
	}: RecipeGad4dBranding = $props();
	const t = useMessage(BRAND_MANAGEMENT_GAD_4D_BRANDING_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_BRAND_MANAGEMENT_GAD_4D_BRANDING_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['brand-management-gad-4d-branding', className].filter(Boolean).join(' ')}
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
			library={BRAND_MANAGEMENT_CONTENT}
			family="gad-4d-branding"
			labels={createFrameworkLabelRecord(TOKEN_BRAND_MANAGEMENT_GAD_4D_BRANDING_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
