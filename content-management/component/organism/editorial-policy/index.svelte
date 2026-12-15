<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { CONTENT_MANAGEMENT_CONTENT } from '$stylist/content-management/const/record/content-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_CONTENT_MANAGEMENT_EDITORIAL_POLICY_ZONE } from '$stylist/content-management/const/array/editorial-policy-zone';
	import { CONTENT_MANAGEMENT_EDITORIAL_POLICY_RULE } from '$stylist/content-management/const/record/editorial-policy-rule';
	import { CONTENT_MANAGEMENT_EDITORIAL_POLICY_MESSAGE } from '$stylist/content-management/const/record/editorial-policy-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeEditorialPolicy } from '$stylist/content-management/interface/recipe/editorial-policy';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeEditorialPolicy = $props();
	const t = useMessage(CONTENT_MANAGEMENT_EDITORIAL_POLICY_MESSAGE);
	const blocks = $derived(
		createFrameworkTextBlocks(
			TOKEN_CONTENT_MANAGEMENT_EDITORIAL_POLICY_ZONE,
			t,
			CONTENT_MANAGEMENT_EDITORIAL_POLICY_RULE
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['content-management-editorial-policy', className].filter(Boolean).join(' ')}
>
	<StructuredTextEditor {blocks} {values} {onchange} label={title ?? t('title')} />
	{#if guide}
		<FrameworkGuide
			library={CONTENT_MANAGEMENT_CONTENT}
			family="editorial-policy"
			labels={createFrameworkLabelRecord(TOKEN_CONTENT_MANAGEMENT_EDITORIAL_POLICY_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
