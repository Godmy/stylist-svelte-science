<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { COPYWRITING_CONTENT } from '$stylist/copywriting/const/record/copywriting-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
	import { createFrameworkScores } from '$stylist/marketing/function/create/framework-scores';
	import { TOKEN_COPYWRITING_HEADLINE_4U_ZONE } from '$stylist/copywriting/const/array/headline-4u-zone';
	import { COPYWRITING_HEADLINE_4U_MESSAGE } from '$stylist/copywriting/const/record/headline-4u-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeHeadline4u } from '$stylist/copywriting/interface/recipe/headline-4u';

	let {
		guide = true,
		scores,
		subject,
		title,
		description,
		class: className = ''
	}: RecipeHeadline4u = $props();
	const t = useMessage(COPYWRITING_HEADLINE_4U_MESSAGE);
	const items = $derived(createFrameworkScores(TOKEN_COPYWRITING_HEADLINE_4U_ZONE, scores, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={subject ?? description ?? t('description')}
	class={['copywriting-headline-4u', className].filter(Boolean).join(' ')}
>
	<ScaleLayout {items} max={4} summaryLabel={t('average')} />
	{#if guide}
		<FrameworkGuide
			library={COPYWRITING_CONTENT}
			family="headline-4u"
			labels={createFrameworkLabelRecord(TOKEN_COPYWRITING_HEADLINE_4U_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
