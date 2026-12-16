<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import HtmlArticle from '$stylist/html/component/organism/article/index.svelte';
	import HtmlSection from '$stylist/html/component/organism/section/index.svelte';
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlUl from '$stylist/html/component/molecule/ul/index.svelte';
	import HtmlLi from '$stylist/html/component/organism/li/index.svelte';
	import HtmlA from '$stylist/html/component/atom/a/index.svelte';
	import HtmlCite from '$stylist/html/component/atom/cite/index.svelte';
	import HtmlTime from '$stylist/html/component/atom/time/index.svelte';
	import HtmlTable from '$stylist/html/component/molecule/table/index.svelte';
	import HtmlThead from '$stylist/html/component/molecule/thead/index.svelte';
	import HtmlTbody from '$stylist/html/component/molecule/tbody/index.svelte';
	import HtmlTr from '$stylist/html/component/molecule/tr/index.svelte';
	import HtmlTh from '$stylist/html/component/organism/th/index.svelte';
	import HtmlTd from '$stylist/html/component/organism/td/index.svelte';
	import Heading from '$stylist/typography/component/atom/heading/index.svelte';
	import Text from '$stylist/typography/component/atom/text/index.svelte';
	import Badge from '$stylist/typography/component/atom/badge/index.svelte';
	import { createPublishingKey } from '$stylist/publishing/function/create/publishing-key';
	import { resolvePublishingTitle } from '$stylist/publishing/function/resolve/publishing-title';
	import { PUBLISHING_CONTENT } from '$stylist/publishing/const/record/publishing-content';
	import { PUBLISHING_PUBLICATION_MESSAGE } from '$stylist/publishing/const/record/publication-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { useFormat } from '$stylist/localization/function/hook/use-format';
	import type { RecipePublication } from '$stylist/publishing/interface/recipe/publication';

	let {
		guide = true,
		publication,
		placements = [],
		channels,
		title,
		description,
		class: className = ''
	}: RecipePublication = $props();
	const t = useMessage(PUBLISHING_PUBLICATION_MESSAGE);
	const format = useFormat();
	const day = (value: string) => format.date(value, { dateStyle: 'medium', timeZone: 'UTC' });
	const paragraphs = $derived(
		(publication.body ?? '')
			.split(/\n\s*\n/)
			.map((paragraph) => paragraph.trim())
			.filter(Boolean)
	);
	const own = $derived(placements.filter((placement) => placement.publication === publication.id));
	const results = (metrics: Record<string, number> | undefined) =>
		Object.entries(metrics ?? {})
			.map(([metric, value]) => `${metric}: ${format.number(value)}`)
			.join(' · ');
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['publishing-publication', className].filter(Boolean).join(' ')}
>
	<HtmlArticle class="publishing-publication__material">
		<HtmlDiv class="publishing-publication__head">
			<Heading level={4} text={publication.title} />
			<Badge variant={publication.status === 'published' ? 'success' : 'neutral'} size="sm"
				>{t(createPublishingKey('status', publication.status))}</Badge
			>
		</HtmlDiv>
		{#if publication.summary}<Text
				text={publication.summary}
				class="publishing-publication__summary"
				block
			/>{/if}
		{#each paragraphs as paragraph, index (index)}<Text text={paragraph} block />{/each}
		{#if publication.media?.length}
			<HtmlSection class="publishing-publication__group">
				<Heading level={5} text={t('mediaTitle')} />
				<HtmlUl>
					{#each publication.media as media (media.url)}
						<HtmlLi>
							<Badge size="sm">{t(createPublishingKey('media', media.kind))}</Badge>
							<HtmlA href={media.url}>{media.caption ?? media.url}</HtmlA>
							{#if media.credit}<Text text={`© ${media.credit}`} />{/if}
						</HtmlLi>
					{/each}
				</HtmlUl>
			</HtmlSection>
		{/if}
		{#if publication.sources?.length}
			<HtmlSection class="publishing-publication__group">
				<Heading level={5} text={t('sourcesTitle')} />
				<HtmlUl>
					{#each publication.sources as source (source.title)}
						<HtmlLi>
							{#if source.url}<HtmlA href={source.url}><HtmlCite>{source.title}</HtmlCite></HtmlA
								>{:else}<HtmlCite>{source.title}</HtmlCite>{/if}{#if source.author}, {source.author}{/if}
						</HtmlLi>
					{/each}
				</HtmlUl>
			</HtmlSection>
		{/if}
	</HtmlArticle>
	<HtmlSection class="publishing-publication__group">
		<Heading level={5} text={t('placementsTitle')} />
		{#if own.length}
			<HtmlDiv class="publishing-publication__scroll">
				<HtmlTable class="publishing-publication__placements">
					<HtmlThead>
						<HtmlTr>
							<HtmlTh scope="col">{t('channel')}</HtmlTh>
							<HtmlTh scope="col">{t('version')}</HtmlTh>
							<HtmlTh scope="col">{t('date')}</HtmlTh>
							<HtmlTh scope="col">{t('state')}</HtmlTh>
							<HtmlTh scope="col">{t('results')}</HtmlTh>
						</HtmlTr>
					</HtmlThead>
					<HtmlTbody>
						{#each own as placement (placement.id)}
							<HtmlTr data-status={placement.status}>
								<HtmlTh scope="row">{resolvePublishingTitle(placement.channel, channels)}</HtmlTh>
								<HtmlTd>
									{#if placement.url}<HtmlA href={placement.url}
											>{placement.title ?? publication.title}</HtmlA
										>{:else}{placement.title ?? publication.title}{/if}
									{#if placement.text}<Text text={placement.text} block />{/if}
								</HtmlTd>
								<HtmlTd>
									{#if placement.published ?? placement.scheduled}
										{@const date = (placement.published ?? placement.scheduled) as string}
										<HtmlTime datetime={date}>{day(date)}</HtmlTime>
									{/if}
								</HtmlTd>
								<HtmlTd>
									<Badge
										variant={placement.status === 'published'
											? 'success'
											: placement.status === 'cancelled'
												? 'danger'
												: 'info'}
										size="sm">{t(createPublishingKey('placement', placement.status))}</Badge
									>
								</HtmlTd>
								<HtmlTd>{results(placement.metrics)}</HtmlTd>
							</HtmlTr>
						{/each}
					</HtmlTbody>
				</HtmlTable>
			</HtmlDiv>
		{:else}
			<Text text={t('notPlaced')} class="publishing-publication__muted" block />
		{/if}
	</HtmlSection>
	{#if guide}
		<FrameworkGuide library={PUBLISHING_CONTENT} family="publication" />
	{/if}
</FrameworkPanel>

<style>
	:global(.publishing-publication__material),
	:global(.publishing-publication__group) {
		display: grid;
		gap: var(--space-2);
	}
	:global(.publishing-publication__head) {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
	}
	:global(:is(.publishing-publication__head, .publishing-publication__group) > :is(h4, h5)) {
		margin: 0;
	}
	:global(.publishing-publication__summary),
	:global(.publishing-publication__muted) {
		color: var(--color-text-secondary);
	}
	:global(.publishing-publication__scroll) {
		overflow-x: auto;
	}
	:global(.publishing-publication__placements) {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--font-size-sm, 0.875rem);
	}
	:global(.publishing-publication__placements :is(th, td)) {
		padding: var(--space-2);
		border-bottom: 1px solid var(--color-border-primary);
		text-align: start;
		vertical-align: top;
	}
</style>
