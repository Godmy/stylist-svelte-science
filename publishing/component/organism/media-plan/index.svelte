<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import CardsLayout from '$stylist/layout/component/organism/cards-layout/index.svelte';
	import HtmlSection from '$stylist/html/component/organism/section/index.svelte';
	import Heading from '$stylist/typography/component/atom/heading/index.svelte';
	import { createPublishingMediaPlanCards } from '$stylist/publishing/function/create/publishing-media-plan-cards';
	import { PUBLISHING_CONTENT } from '$stylist/publishing/const/record/publishing-content';
	import { PUBLISHING_MEDIA_PLAN_MESSAGE } from '$stylist/publishing/const/record/media-plan-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { useFormat } from '$stylist/localization/function/hook/use-format';
	import type { RecipeMediaPlan } from '$stylist/publishing/interface/recipe/media-plan';

	let {
		guide = true,
		mediaPlan,
		columns = 3,
		title,
		description,
		class: className = ''
	}: RecipeMediaPlan = $props();
	const t = useMessage(PUBLISHING_MEDIA_PLAN_MESSAGE);
	const format = useFormat();
	const DATE: Intl.DateTimeFormatOptions = { dateStyle: 'medium', timeZone: 'UTC' };
	const groups = $derived(createPublishingMediaPlanCards(mediaPlan, t));
	const sections = $derived([
		{ id: 'goals', title: t('goalsTitle'), cards: groups.goals },
		{ id: 'audiences', title: t('audiencesTitle'), cards: groups.audiences },
		{ id: 'channels', title: t('channelsTitle'), cards: groups.channels }
	]);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ??
		t('period', {
			title: mediaPlan.title,
			start: format.date(mediaPlan.start, DATE),
			end: format.date(mediaPlan.end, DATE)
		})}
	class={['publishing-media-plan', className].filter(Boolean).join(' ')}
>
	{#each sections as section (section.id)}
		<HtmlSection class="publishing-media-plan__group" data-group={section.id}>
			<Heading level={4} text={section.title} />
			<CardsLayout cards={section.cards} {columns} empty={t('empty')} />
		</HtmlSection>
	{/each}
	{#if guide}
		<FrameworkGuide library={PUBLISHING_CONTENT} family="media-plan" />
	{/if}
</FrameworkPanel>

<style>
	:global(.publishing-media-plan__group) {
		display: grid;
		gap: var(--space-2);
	}
	:global(.publishing-media-plan__group > h4) {
		margin: 0;
	}
</style>
