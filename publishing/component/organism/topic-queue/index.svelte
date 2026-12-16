<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import HtmlOl from '$stylist/html/component/molecule/ol/index.svelte';
	import HtmlLi from '$stylist/html/component/organism/li/index.svelte';
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlStrong from '$stylist/html/component/atom/strong/index.svelte';
	import HtmlTime from '$stylist/html/component/atom/time/index.svelte';
	import Text from '$stylist/typography/component/atom/text/index.svelte';
	import Badge from '$stylist/typography/component/atom/badge/index.svelte';
	import { createPublishingQueue } from '$stylist/publishing/function/create/publishing-queue';
	import { createPublishingKey } from '$stylist/publishing/function/create/publishing-key';
	import { resolvePublishingTitle } from '$stylist/publishing/function/resolve/publishing-title';
	import { TOKEN_PUBLISHING_TOPIC } from '$stylist/publishing/const/array/publishing-topic';
	import { PUBLISHING_CONTENT } from '$stylist/publishing/const/record/publishing-content';
	import { PUBLISHING_TOPIC_QUEUE_MESSAGE } from '$stylist/publishing/const/record/topic-queue-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { useFormat } from '$stylist/localization/function/hook/use-format';
	import type { TokenPublishingTopic } from '$stylist/publishing/type/alias/topic';
	import type { RecipeTopicQueue } from '$stylist/publishing/interface/recipe/topic-queue';

	let {
		guide = true,
		ideas,
		topics,
		limit,
		title,
		description,
		class: className = ''
	}: RecipeTopicQueue = $props();
	const t = useMessage(PUBLISHING_TOPIC_QUEUE_MESSAGE);
	const format = useFormat();
	const queue = $derived(createPublishingQueue(ideas).slice(0, limit));
	const typical = (id: string) =>
		(TOKEN_PUBLISHING_TOPIC as readonly string[]).includes(id)
			? t(createPublishingKey('topic', id as TokenPublishingTopic))
			: undefined;
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['publishing-topic-queue', className].filter(Boolean).join(' ')}
>
	{#if queue.length}
		<HtmlOl class="publishing-topic-queue__list">
			{#each queue as idea (idea.id)}
				{@const priority = idea.priority ?? 'medium'}
				<HtmlLi class="publishing-topic-queue__idea" data-priority={priority}>
					<HtmlDiv class="publishing-topic-queue__head">
						<HtmlStrong>{idea.title}</HtmlStrong>
						<Badge
							variant={priority === 'high' ? 'warning' : 'neutral'}
							size="sm"
							title={t('priority')}>{t(createPublishingKey('priority', priority))}</Badge
						>
						{#if idea.topic}<Badge size="sm"
								>{resolvePublishingTitle(idea.topic, topics, typical)}</Badge
							>{/if}
					</HtmlDiv>
					{#if idea.note}<Text text={idea.note} block />{/if}
					<HtmlTime datetime={idea.added} class="publishing-topic-queue__added"
						>{t('added', {
							date: format.date(idea.added, { dateStyle: 'medium', timeZone: 'UTC' })
						})}</HtmlTime
					>
				</HtmlLi>
			{/each}
		</HtmlOl>
	{:else}
		<Text text={t('empty')} class="publishing-topic-queue__added" block />
	{/if}
	{#if guide}
		<FrameworkGuide library={PUBLISHING_CONTENT} family="topic-queue" />
	{/if}
</FrameworkPanel>

<style>
	:global(.publishing-topic-queue__list) {
		display: grid;
		gap: var(--space-3);
		margin: 0;
		padding-inline-start: var(--space-5);
	}
	:global(.publishing-topic-queue__idea) {
		display: grid;
		gap: var(--space-1);
	}
	:global(.publishing-topic-queue__head) {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
	}
	:global(.publishing-topic-queue__added) {
		color: var(--color-text-secondary);
		font-size: var(--font-size-sm, 0.875rem);
	}
</style>
