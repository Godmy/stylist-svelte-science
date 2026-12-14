<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_BRAND_MANAGEMENT_BRAND_PLATFORM_ZONE } from '$stylist/brand-management/const/array/brand-platform-zone';
	import { BRAND_MANAGEMENT_BRAND_PLATFORM_RULE } from '$stylist/brand-management/const/record/brand-platform-rule';
	import { BRAND_MANAGEMENT_BRAND_PLATFORM_MESSAGE } from '$stylist/brand-management/const/record/brand-platform-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeBrandPlatform } from '$stylist/brand-management/interface/recipe/brand-platform';

	let {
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
</FrameworkPanel>
