<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { COPYWRITING_CONTENT } from '$stylist/copywriting/const/record/copywriting-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_COPYWRITING_FAB_FORMULA_ZONE } from '$stylist/copywriting/const/array/fab-formula-zone';
	import { COPYWRITING_FAB_FORMULA_RULE } from '$stylist/copywriting/const/record/fab-formula-rule';
	import { COPYWRITING_FAB_FORMULA_MESSAGE } from '$stylist/copywriting/const/record/fab-formula-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeFabFormula } from '$stylist/copywriting/interface/recipe/fab-formula';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeFabFormula = $props();
	const t = useMessage(COPYWRITING_FAB_FORMULA_MESSAGE);
	const blocks = $derived(
		createFrameworkTextBlocks(TOKEN_COPYWRITING_FAB_FORMULA_ZONE, t, COPYWRITING_FAB_FORMULA_RULE)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['copywriting-fab-formula', className].filter(Boolean).join(' ')}
>
	<StructuredTextEditor {blocks} {values} {onchange} label={title ?? t('title')} />
	{#if guide}
		<FrameworkGuide
			library={COPYWRITING_CONTENT}
			family="fab-formula"
			labels={createFrameworkLabelRecord(TOKEN_COPYWRITING_FAB_FORMULA_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
