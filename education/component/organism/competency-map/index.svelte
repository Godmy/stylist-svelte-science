<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { EDUCATION_CONTENT } from '$stylist/education/const/record/education-content';
	import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
	import { EDUCATION_COMPETENCY_MAP_MESSAGE } from '$stylist/education/const/record/competency-map-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeCompetencyMap } from '$stylist/education/interface/recipe/competency-map';

	let {
		guide = true,
		items,
		max = 5,
		title,
		description,
		class: className = ''
	}: RecipeCompetencyMap = $props();
	const t = useMessage(EDUCATION_COMPETENCY_MAP_MESSAGE);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['education-competency-map', className].filter(Boolean).join(' ')}
>
	<ScaleLayout {items} {max} summaryLabel={t('summary')} />
	{#if guide}
		<FrameworkGuide library={EDUCATION_CONTENT} family="competency-map" />
	{/if}
</FrameworkPanel>
