<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { COPYWRITING_CONTENT } from '$stylist/copywriting/const/record/copywriting-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_COPYWRITING_UNIQUE_SELLING_PROPOSITION_ZONE } from '$stylist/copywriting/const/array/unique-selling-proposition-zone';
	import { COPYWRITING_UNIQUE_SELLING_PROPOSITION_RULE } from '$stylist/copywriting/const/record/unique-selling-proposition-rule';
	import { COPYWRITING_UNIQUE_SELLING_PROPOSITION_MESSAGE } from '$stylist/copywriting/const/record/unique-selling-proposition-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeUniqueSellingProposition } from '$stylist/copywriting/interface/recipe/unique-selling-proposition';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeUniqueSellingProposition = $props();
	const t = useMessage(COPYWRITING_UNIQUE_SELLING_PROPOSITION_MESSAGE);
	const blocks = $derived(
		createFrameworkTextBlocks(
			TOKEN_COPYWRITING_UNIQUE_SELLING_PROPOSITION_ZONE,
			t,
			COPYWRITING_UNIQUE_SELLING_PROPOSITION_RULE
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['copywriting-unique-selling-proposition', className].filter(Boolean).join(' ')}
>
	<StructuredTextEditor {blocks} {values} {onchange} label={title ?? t('title')} />
	{#if guide}
		<FrameworkGuide
			library={COPYWRITING_CONTENT}
			family="unique-selling-proposition"
			labels={createFrameworkLabelRecord(TOKEN_COPYWRITING_UNIQUE_SELLING_PROPOSITION_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
