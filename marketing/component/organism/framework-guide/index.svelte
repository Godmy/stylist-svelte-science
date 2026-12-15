<script lang="ts">
	import HtmlDetails from '$stylist/html/component/molecule/details/index.svelte';
	import HtmlSummary from '$stylist/html/component/atom/summary/index.svelte';
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlSection from '$stylist/html/component/organism/section/index.svelte';
	import HtmlUl from '$stylist/html/component/molecule/ul/index.svelte';
	import HtmlOl from '$stylist/html/component/molecule/ol/index.svelte';
	import HtmlLi from '$stylist/html/component/organism/li/index.svelte';
	import HtmlDl from '$stylist/html/component/molecule/dl/index.svelte';
	import HtmlDt from '$stylist/html/component/organism/dt/index.svelte';
	import HtmlDd from '$stylist/html/component/organism/dd/index.svelte';
	import HtmlCite from '$stylist/html/component/atom/cite/index.svelte';
	import HtmlA from '$stylist/html/component/atom/a/index.svelte';
	import HtmlTime from '$stylist/html/component/atom/time/index.svelte';
	import Heading from '$stylist/typography/component/atom/heading/index.svelte';
	import Text from '$stylist/typography/component/atom/text/index.svelte';
	import Badge from '$stylist/typography/component/atom/badge/index.svelte';
	import createFrameworkGuideState from '$stylist/marketing/component/organism/framework-guide/state.svelte';
	import { MARKETING_FRAMEWORK_GUIDE_MESSAGE } from '$stylist/marketing/const/record/framework-guide-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeFrameworkGuide } from '$stylist/marketing/interface/recipe/framework-guide';

	let props: RecipeFrameworkGuide = $props();
	const state = createFrameworkGuideState(() => props);
	const t = useMessage(MARKETING_FRAMEWORK_GUIDE_MESSAGE);
</script>

<HtmlDetails
	class={['marketing-framework-guide', props.class].filter(Boolean).join(' ')}
	open={props.open ?? false}
	data-family={props.family}
>
	<HtmlSummary class="marketing-framework-guide__toggle">{t('about')}</HtmlSummary>
	{#if state.content}
		{@const content = state.content}
		<HtmlDiv class="marketing-framework-guide__body" lang={content.locale}>
			<HtmlDiv class="marketing-framework-guide__facts">
				{#if state.status}
					<Badge
						variant={state.status === 'reviewed'
							? 'success'
							: state.status === 'outdated'
								? 'warning'
								: 'neutral'}
						label={t(state.status)}
						data-status={state.status}
					/>
				{/if}
				<Badge variant="info" label={t(content.meta.level)} />
				{#if content.meta.origin}
					<Text
						text={`${t('author')}: ${content.meta.origin.author}${content.meta.origin.year ? `, ${content.meta.origin.year}` : ''}`}
					/>
				{/if}
				<HtmlTime datetime={content.meta.updated}
					>{t('updated', { date: content.meta.updated })}</HtmlTime
				>
				<Text text={`${t('languages')}: ${content.locales.join(', ')}`} />
			</HtmlDiv>
			{#each content.summary as paragraph, index (index)}
				<Text text={paragraph} block class="marketing-framework-guide__summary" />
			{/each}
			{#each state.groups as group (group.kind)}
				<HtmlSection class="marketing-framework-guide__group" data-kind={group.kind}>
					<Heading level={4} text={t(group.kind)} />
					{#each group.sections as section (section.id)}
						<HtmlDiv class="marketing-framework-guide__section" data-section={section.id}>
							<Heading level={5} text={section.title} />
							{#each section.text as paragraph, index (index)}
								<Text text={paragraph} block />
							{/each}
							{#if Object.keys(section.values).length > 0}
								<HtmlDl class="marketing-framework-guide__values">
									{#each Object.entries(section.values) as [key, value] (key)}
										<HtmlDt>{state.label(key)}</HtmlDt>
										<HtmlDd>{value}</HtmlDd>
									{/each}
								</HtmlDl>
							{/if}
							{#if section.items.length > 0}
								{#if section.ordered}
									<HtmlOl>
										{#each section.items as item, index (index)}<HtmlLi>{item}</HtmlLi>{/each}
									</HtmlOl>
								{:else}
									<HtmlUl>
										{#each section.items as item, index (index)}<HtmlLi>{item}</HtmlLi>{/each}
									</HtmlUl>
								{/if}
							{/if}
						</HtmlDiv>
					{/each}
				</HtmlSection>
			{/each}
			{#if content.meta.sources.length > 0}
				<HtmlSection class="marketing-framework-guide__group" data-kind="sources">
					<Heading level={4} text={t('sources')} />
					<HtmlUl>
						{#each content.meta.sources as source, index (index)}
							<HtmlLi>
								{#if source.url}
									<HtmlA href={source.url} rel="noreferrer" target="_blank"
										><HtmlCite>{source.title}</HtmlCite></HtmlA
									>
								{:else}
									<HtmlCite>{source.title}</HtmlCite>
								{/if}
								{[source.author, source.year].filter(Boolean).join(', ')}
							</HtmlLi>
						{/each}
					</HtmlUl>
				</HtmlSection>
			{/if}
			{#if content.meta.related.length > 0}
				<Text
					text={`${t('related')}: ${content.meta.related.map(state.related).join(' · ')}`}
					block
				/>
			{/if}
		</HtmlDiv>
	{:else}
		<Text text={state.loading ? t('loading') : t('unavailable')} block />
	{/if}
</HtmlDetails>

<style>
	:global(.marketing-framework-guide) {
		border: 1px solid var(--color-border-primary);
		border-radius: var(--radius-md, 0.5rem);
		padding: var(--space-2) var(--space-3);
	}
	:global(.marketing-framework-guide__toggle) {
		cursor: pointer;
		font-weight: 600;
	}
	:global(.marketing-framework-guide__body),
	:global(.marketing-framework-guide__group),
	:global(.marketing-framework-guide__section) {
		display: grid;
		gap: var(--space-2);
	}
	:global(.marketing-framework-guide__body) {
		margin-top: var(--space-3);
		gap: var(--space-3);
	}
	:global(.marketing-framework-guide__facts) {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2);
		color: var(--color-text-secondary);
	}
	:global(.marketing-framework-guide__values) {
		display: grid;
		grid-template-columns: max-content 1fr;
		gap: var(--space-1) var(--space-3);
		margin: 0;
	}
	:global(.marketing-framework-guide__values dt) {
		font-weight: 600;
	}
	:global(.marketing-framework-guide__values dd) {
		margin: 0;
	}
</style>
