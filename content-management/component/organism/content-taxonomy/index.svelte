<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { CONTENT_MANAGEMENT_CONTENT } from '$stylist/content-management/const/record/content-management-content';
	import CardsLayout from '$stylist/layout/component/organism/cards-layout/index.svelte';
	import { createFrameworkCards } from '$stylist/marketing/function/create/framework-cards';
	import { TOKEN_CONTENT_MANAGEMENT_CONTENT_TAXONOMY_FIELD } from '$stylist/content-management/const/array/content-taxonomy-field';
	import { CONTENT_MANAGEMENT_CONTENT_TAXONOMY_MESSAGE } from '$stylist/content-management/const/record/content-taxonomy-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeContentTaxonomy } from '$stylist/content-management/interface/recipe/content-taxonomy';

	let {
		guide = true,
		categories,
		columns = 2,
		title,
		description,
		class: className = ''
	}: RecipeContentTaxonomy = $props();
	const t = useMessage(CONTENT_MANAGEMENT_CONTENT_TAXONOMY_MESSAGE);
	const cards = $derived(
		createFrameworkCards(categories, TOKEN_CONTENT_MANAGEMENT_CONTENT_TAXONOMY_FIELD, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['content-management-content-taxonomy', className].filter(Boolean).join(' ')}
>
	<CardsLayout {cards} {columns} empty={t('empty')} />
	{#if guide}
		<FrameworkGuide library={CONTENT_MANAGEMENT_CONTENT} family="content-taxonomy" />
	{/if}
</FrameworkPanel>
