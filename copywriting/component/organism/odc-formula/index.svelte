<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { COPYWRITING_CONTENT } from '$stylist/copywriting/const/record/copywriting-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_COPYWRITING_ODC_FORMULA_ZONE } from '$stylist/copywriting/const/array/odc-formula-zone';
	import { COPYWRITING_ODC_FORMULA_RULE } from '$stylist/copywriting/const/record/odc-formula-rule';
	import { COPYWRITING_ODC_FORMULA_MESSAGE } from '$stylist/copywriting/const/record/odc-formula-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeOdcFormula } from '$stylist/copywriting/interface/recipe/odc-formula';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeOdcFormula = $props();
	const t = useMessage(COPYWRITING_ODC_FORMULA_MESSAGE);
	const blocks = $derived(
		createFrameworkTextBlocks(TOKEN_COPYWRITING_ODC_FORMULA_ZONE, t, COPYWRITING_ODC_FORMULA_RULE)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['copywriting-odc-formula', className].filter(Boolean).join(' ')}
>
	<StructuredTextEditor {blocks} {values} {onchange} label={title ?? t('title')} />
	{#if guide}
		<FrameworkGuide
			library={COPYWRITING_CONTENT}
			family="odc-formula"
			labels={createFrameworkLabelRecord(TOKEN_COPYWRITING_ODC_FORMULA_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
