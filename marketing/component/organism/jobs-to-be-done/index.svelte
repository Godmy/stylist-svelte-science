<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
	import CardsLayout from '$stylist/layout/component/organism/cards-layout/index.svelte';
	import { createJobStoryCards } from '$stylist/marketing/function/create/job-story-cards';
	import { MARKETING_JOBS_TO_BE_DONE_MESSAGE } from '$stylist/marketing/const/record/jobs-to-be-done-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeJobsToBeDone } from '$stylist/marketing/interface/recipe/jobs-to-be-done';

	let {
		guide = true,
		jobs,
		title,
		description,
		columns = 2,
		class: className = ''
	}: RecipeJobsToBeDone = $props();
	const t = useMessage(MARKETING_JOBS_TO_BE_DONE_MESSAGE);
	const cards = $derived(createJobStoryCards(jobs, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-jobs-to-be-done', className].filter(Boolean).join(' ')}
>
	<CardsLayout {cards} {columns} empty={t('empty')} />
	{#if guide}
		<FrameworkGuide library={MARKETING_CONTENT} family="jobs-to-be-done" />
	{/if}
</FrameworkPanel>
