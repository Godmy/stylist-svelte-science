<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_COPYWRITING_COPYWRITING_BRIEF_ZONE } from '$stylist/copywriting/const/array/copywriting-brief-zone';
	import { COPYWRITING_COPYWRITING_BRIEF_RULE } from '$stylist/copywriting/const/record/copywriting-brief-rule';
	import { COPYWRITING_COPYWRITING_BRIEF_MESSAGE } from '$stylist/copywriting/const/record/copywriting-brief-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeCopywritingBrief } from '$stylist/copywriting/interface/recipe/copywriting-brief';

	let {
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
</FrameworkPanel>
