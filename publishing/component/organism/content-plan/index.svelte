<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import HtmlTable from '$stylist/html/component/molecule/table/index.svelte';
	import HtmlThead from '$stylist/html/component/molecule/thead/index.svelte';
	import HtmlTbody from '$stylist/html/component/molecule/tbody/index.svelte';
	import HtmlTr from '$stylist/html/component/molecule/tr/index.svelte';
	import HtmlTh from '$stylist/html/component/organism/th/index.svelte';
	import HtmlTd from '$stylist/html/component/organism/td/index.svelte';
	import HtmlTime from '$stylist/html/component/atom/time/index.svelte';
	import Text from '$stylist/typography/component/atom/text/index.svelte';
	import Badge from '$stylist/typography/component/atom/badge/index.svelte';
	import { createPublishingPlanRows } from '$stylist/publishing/function/create/publishing-plan-rows';
	import { createPublishingKey } from '$stylist/publishing/function/create/publishing-key';
	import { PUBLISHING_CONTENT } from '$stylist/publishing/const/record/publishing-content';
	import { PUBLISHING_CONTENT_PLAN_MESSAGE } from '$stylist/publishing/const/record/content-plan-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { useFormat } from '$stylist/localization/function/hook/use-format';
	import type { RecipeContentPlan } from '$stylist/publishing/interface/recipe/content-plan';

	let {
		guide = true,
		contentPlan,
		mediaPlan,
		title,
		description,
		class: className = ''
	}: RecipeContentPlan = $props();
	const t = useMessage(PUBLISHING_CONTENT_PLAN_MESSAGE);
	const format = useFormat();
	const rows = $derived(createPublishingPlanRows(contentPlan, mediaPlan, t));
	const columns = $derived([
		t('item'),
		t('questionWhy'),
		t('questionWhom'),
		t('questionTopic'),
		t('rubric'),
		t('format'),
		t('type'),
		t('questionWhere'),
		t('questionMeasure'),
		t('due'),
		t('owner'),
		t('status'),
		t('problems')
	]);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['publishing-content-plan', className].filter(Boolean).join(' ')}
>
	{#if rows.length}
		<HtmlDiv class="publishing-content-plan__scroll">
			<HtmlTable class="publishing-content-plan__table">
				<HtmlThead>
					<HtmlTr>
						{#each columns as column (column)}<HtmlTh scope="col">{column}</HtmlTh>{/each}
					</HtmlTr>
				</HtmlThead>
				<HtmlTbody>
					{#each rows as row (row.id)}
						<HtmlTr data-complete={row.problems.length === 0}>
							<HtmlTh scope="row">{row.title}</HtmlTh>
							<HtmlTd>{row.why}</HtmlTd>
							<HtmlTd>{row.whom}</HtmlTd>
							<HtmlTd>{row.topic}</HtmlTd>
							<HtmlTd>{row.rubric}</HtmlTd>
							<HtmlTd>{row.format}</HtmlTd>
							<HtmlTd>{row.type}</HtmlTd>
							<HtmlTd>{row.where.join(', ')}</HtmlTd>
							<HtmlTd>{row.measure}</HtmlTd>
							<HtmlTd>
								{#if row.due}<HtmlTime datetime={row.due}
										>{format.date(row.due, { dateStyle: 'short', timeZone: 'UTC' })}</HtmlTime
									>{/if}
							</HtmlTd>
							<HtmlTd>{row.owner}</HtmlTd>
							<HtmlTd>
								<Badge variant={row.status === 'published' ? 'success' : 'neutral'} size="sm"
									>{t(createPublishingKey('status', row.status))}</Badge
								>
							</HtmlTd>
							<HtmlTd>
								{#if row.problems.length}
									<HtmlDiv class="publishing-content-plan__problems">
										{#each row.problems as problem (problem)}
											<Badge variant="warning" size="sm" data-question={problem}
												>{t(createPublishingKey('question', problem))}</Badge
											>
										{/each}
									</HtmlDiv>
								{:else}
									<Text text={t('complete')} class="publishing-content-plan__complete" />
								{/if}
							</HtmlTd>
						</HtmlTr>
					{/each}
				</HtmlTbody>
			</HtmlTable>
		</HtmlDiv>
	{:else}
		<Text text={t('empty')} class="publishing-content-plan__empty" block />
	{/if}
	{#if guide}
		<FrameworkGuide library={PUBLISHING_CONTENT} family="content-plan" />
	{/if}
</FrameworkPanel>

<style>
	:global(.publishing-content-plan__scroll) {
		overflow-x: auto;
	}
	:global(.publishing-content-plan__table) {
		width: 100%;
		border-collapse: collapse;
		font-size: var(--font-size-sm, 0.875rem);
	}
	:global(.publishing-content-plan__table :is(th, td)) {
		padding: var(--space-2);
		border-bottom: 1px solid var(--color-border-primary);
		text-align: start;
		vertical-align: top;
	}
	:global(.publishing-content-plan__table thead th) {
		color: var(--color-text-secondary);
		font-weight: 600;
		white-space: nowrap;
	}
	:global(.publishing-content-plan__problems) {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1);
	}
	:global(.publishing-content-plan__complete),
	:global(.publishing-content-plan__empty) {
		color: var(--color-text-secondary);
	}
</style>
