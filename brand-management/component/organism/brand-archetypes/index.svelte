<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { BRAND_MANAGEMENT_CONTENT } from '$stylist/brand-management/const/record/brand-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { createSelectionTones } from '$stylist/marketing/function/create/selection-tones';
	import { TOKEN_BRAND_MANAGEMENT_BRAND_ARCHETYPES_ZONE } from '$stylist/brand-management/const/array/brand-archetypes-zone';
	import { BRAND_MANAGEMENT_BRAND_ARCHETYPES_MESSAGE } from '$stylist/brand-management/const/record/brand-archetypes-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeBrandArchetypes } from '$stylist/brand-management/interface/recipe/brand-archetypes';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		selected
	}: RecipeBrandArchetypes = $props();
	const t = useMessage(BRAND_MANAGEMENT_BRAND_ARCHETYPES_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(
			TOKEN_BRAND_MANAGEMENT_BRAND_ARCHETYPES_ZONE,
			entries,
			t,
			createSelectionTones(selected)
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['brand-management-brand-archetypes', className].filter(Boolean).join(' ')}
>
	<MatrixLayout
		{blocks}
		columns={3}
		rowLabels={[t('independence'), t('mastery'), t('belonging'), t('stability')]}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={BRAND_MANAGEMENT_CONTENT}
			family="brand-archetypes"
			labels={createFrameworkLabelRecord(TOKEN_BRAND_MANAGEMENT_BRAND_ARCHETYPES_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
