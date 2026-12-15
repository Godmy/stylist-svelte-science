<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { CONTENT_MANAGEMENT_CONTENT } from '$stylist/content-management/const/record/content-management-content';
	import CardsLayout from '$stylist/layout/component/organism/cards-layout/index.svelte';
	import { createFrameworkCards } from '$stylist/marketing/function/create/framework-cards';
	import { TOKEN_CONTENT_MANAGEMENT_CONTENT_RUBRICATOR_FIELD } from '$stylist/content-management/const/array/content-rubricator-field';
	import { CONTENT_MANAGEMENT_CONTENT_RUBRICATOR_MESSAGE } from '$stylist/content-management/const/record/content-rubricator-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeContentRubricator } from '$stylist/content-management/interface/recipe/content-rubricator';

	let {
		guide = true,
		rubrics,
		columns = 2,
		title,
		description,
		class: className = ''
	}: RecipeContentRubricator = $props();
	const t = useMessage(CONTENT_MANAGEMENT_CONTENT_RUBRICATOR_MESSAGE);
	const cards = $derived(
		createFrameworkCards(rubrics, TOKEN_CONTENT_MANAGEMENT_CONTENT_RUBRICATOR_FIELD, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['content-management-content-rubricator', className].filter(Boolean).join(' ')}
>
	<CardsLayout {cards} {columns} empty={t('empty')} />
	{#if guide}
		<FrameworkGuide library={CONTENT_MANAGEMENT_CONTENT} family="content-rubricator" />
	{/if}
</FrameworkPanel>
