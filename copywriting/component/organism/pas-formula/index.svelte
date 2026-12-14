<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_COPYWRITING_PAS_FORMULA_ZONE } from '$stylist/copywriting/const/array/pas-formula-zone';
	import { COPYWRITING_PAS_FORMULA_RULE } from '$stylist/copywriting/const/record/pas-formula-rule';
	import { COPYWRITING_PAS_FORMULA_MESSAGE } from '$stylist/copywriting/const/record/pas-formula-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipePasFormula } from '$stylist/copywriting/interface/recipe/pas-formula';

	let { values, onchange, title, description, class: className = '' }: RecipePasFormula = $props();
	const t = useMessage(COPYWRITING_PAS_FORMULA_MESSAGE);
	const blocks = $derived(
		createFrameworkTextBlocks(TOKEN_COPYWRITING_PAS_FORMULA_ZONE, t, COPYWRITING_PAS_FORMULA_RULE)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['copywriting-pas-formula', className].filter(Boolean).join(' ')}
>
	<StructuredTextEditor {blocks} {values} {onchange} label={title ?? t('title')} />
</FrameworkPanel>
