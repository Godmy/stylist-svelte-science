<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { COPYWRITING_CONTENT } from '$stylist/copywriting/const/record/copywriting-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_COPYWRITING_COPYWRITING_BRIEF_ZONE } from '$stylist/copywriting/const/array/copywriting-brief-zone';
	import { COPYWRITING_COPYWRITING_BRIEF_RULE } from '$stylist/copywriting/const/record/copywriting-brief-rule';
	import { COPYWRITING_COPYWRITING_BRIEF_MESSAGE } from '$stylist/copywriting/const/record/copywriting-brief-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeCopywritingBrief } from '$stylist/copywriting/interface/recipe/copywriting-brief';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeCopywritingBrief = $props();
	const t = useMessage(COPYWRITING_COPYWRITING_BRIEF_MESSAGE);
	const blocks = $derived(
		createFrameworkTextBlocks(
			TOKEN_COPYWRITING_COPYWRITING_BRIEF_ZONE,
			t,
			COPYWRITING_COPYWRITING_BRIEF_RULE
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['copywriting-copywriting-brief', className].filter(Boolean).join(' ')}
>
	<StructuredTextEditor {blocks} {values} {onchange} label={title ?? t('title')} />
	{#if guide}
		<FrameworkGuide
			library={COPYWRITING_CONTENT}
			family="copywriting-brief"
			labels={createFrameworkLabelRecord(TOKEN_COPYWRITING_COPYWRITING_BRIEF_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
