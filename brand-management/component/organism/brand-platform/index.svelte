<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { BRAND_MANAGEMENT_CONTENT } from '$stylist/brand-management/const/record/brand-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_BRAND_MANAGEMENT_BRAND_PLATFORM_ZONE } from '$stylist/brand-management/const/array/brand-platform-zone';
	import { BRAND_MANAGEMENT_BRAND_PLATFORM_RULE } from '$stylist/brand-management/const/record/brand-platform-rule';
	import { BRAND_MANAGEMENT_BRAND_PLATFORM_MESSAGE } from '$stylist/brand-management/const/record/brand-platform-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeBrandPlatform } from '$stylist/brand-management/interface/recipe/brand-platform';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeBrandPlatform = $props();
	const t = useMessage(BRAND_MANAGEMENT_BRAND_PLATFORM_MESSAGE);
	const blocks = $derived(
		createFrameworkTextBlocks(
			TOKEN_BRAND_MANAGEMENT_BRAND_PLATFORM_ZONE,
			t,
			BRAND_MANAGEMENT_BRAND_PLATFORM_RULE
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['brand-management-brand-platform', className].filter(Boolean).join(' ')}
>
	<StructuredTextEditor {blocks} {values} {onchange} label={title ?? t('title')} />
	{#if guide}
		<FrameworkGuide
			library={BRAND_MANAGEMENT_CONTENT}
			family="brand-platform"
			labels={createFrameworkLabelRecord(TOKEN_BRAND_MANAGEMENT_BRAND_PLATFORM_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
