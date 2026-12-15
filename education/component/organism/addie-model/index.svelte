<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { EDUCATION_CONTENT } from '$stylist/education/const/record/education-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_EDUCATION_ADDIE_MODEL_ZONE } from '$stylist/education/const/array/addie-model-zone';
	import { EDUCATION_ADDIE_MODEL_MESSAGE } from '$stylist/education/const/record/addie-model-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeAddieModel } from '$stylist/education/interface/recipe/addie-model';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeAddieModel = $props();
	const t = useMessage(EDUCATION_ADDIE_MODEL_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_EDUCATION_ADDIE_MODEL_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['education-addie-model', className].filter(Boolean).join(' ')}
>
	<FlowLayout {blocks} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={EDUCATION_CONTENT}
			family="addie-model"
			labels={createFrameworkLabelRecord(TOKEN_EDUCATION_ADDIE_MODEL_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
