<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { COPYWRITING_CONTENT } from '$stylist/copywriting/const/record/copywriting-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_COPYWRITING_INFO_STYLE_CHECKER_ZONE } from '$stylist/copywriting/const/array/info-style-checker-zone';
	import { COPYWRITING_INFO_STYLE_CHECKER_RULE } from '$stylist/copywriting/const/record/info-style-checker-rule';
	import { COPYWRITING_INFO_STYLE_CHECKER_MESSAGE } from '$stylist/copywriting/const/record/info-style-checker-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeInfoStyleChecker } from '$stylist/copywriting/interface/recipe/info-style-checker';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeInfoStyleChecker = $props();
	const t = useMessage(COPYWRITING_INFO_STYLE_CHECKER_MESSAGE);
	const blocks = $derived(
		createFrameworkTextBlocks(
			TOKEN_COPYWRITING_INFO_STYLE_CHECKER_ZONE,
			t,
			COPYWRITING_INFO_STYLE_CHECKER_RULE
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['copywriting-info-style-checker', className].filter(Boolean).join(' ')}
>
	<StructuredTextEditor {blocks} {values} {onchange} label={title ?? t('title')} />
	{#if guide}
		<FrameworkGuide
			library={COPYWRITING_CONTENT}
			family="info-style-checker"
			labels={createFrameworkLabelRecord(TOKEN_COPYWRITING_INFO_STYLE_CHECKER_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
