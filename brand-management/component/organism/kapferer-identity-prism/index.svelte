<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { BRAND_MANAGEMENT_CONTENT } from '$stylist/brand-management/const/record/brand-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_BRAND_MANAGEMENT_KAPFERER_IDENTITY_PRISM_ZONE } from '$stylist/brand-management/const/array/kapferer-identity-prism-zone';
	import { BRAND_MANAGEMENT_KAPFERER_IDENTITY_PRISM_MESSAGE } from '$stylist/brand-management/const/record/kapferer-identity-prism-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeKapfererIdentityPrism } from '$stylist/brand-management/interface/recipe/kapferer-identity-prism';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		subject
	}: RecipeKapfererIdentityPrism = $props();
	const t = useMessage(BRAND_MANAGEMENT_KAPFERER_IDENTITY_PRISM_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_BRAND_MANAGEMENT_KAPFERER_IDENTITY_PRISM_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['brand-management-kapferer-identity-prism', className].filter(Boolean).join(' ')}
>
	<RadialLayout
		{blocks}
		shape="prism"
		centerTitle={subject ?? t('center')}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={BRAND_MANAGEMENT_CONTENT}
			family="kapferer-identity-prism"
			labels={createFrameworkLabelRecord(TOKEN_BRAND_MANAGEMENT_KAPFERER_IDENTITY_PRISM_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
