<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
	import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
	import FrameworkBlock from '$stylist/layout/component/molecule/framework-block/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { createPorterForceScores } from '$stylist/marketing/function/create/porter-force-scores';
	import { TOKEN_MARKETING_PORTER_ZONE } from '$stylist/marketing/const/array/porter-zone';
	import { MARKETING_PORTER_FIVE_FORCES_MESSAGE } from '$stylist/marketing/const/record/porter-five-forces-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipePorterFiveForces } from '$stylist/marketing/interface/recipe/porter-five-forces';

	let {
		guide = true,
		entries,
		intensity,
		title,
		description,
		block,
		class: className = ''
	}: RecipePorterFiveForces = $props();
	const t = useMessage(MARKETING_PORTER_FIVE_FORCES_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_MARKETING_PORTER_ZONE, entries, t, { rivalry: 'accent' })
	);
	const scores = $derived(createPorterForceScores(TOKEN_MARKETING_PORTER_ZONE, intensity ?? {}, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-porter-five-forces', className].filter(Boolean).join(' ')}
>
	<RadialLayout
		blocks={blocks.slice(1)}
		shape="polygon"
		empty={t('empty')}
		{block}
		style="--radial-center-width: 30%"
	>
		{#snippet center()}
			{#if block}
				{@render block(blocks[0], 0)}
			{:else}
				<FrameworkBlock block={blocks[0]} empty={t('empty')} />
			{/if}
		{/snippet}
	</RadialLayout>
	{#if scores.length}
		<ScaleLayout items={scores} max={5} summaryLabel={t('intensity')} />
	{/if}
	{#if guide}
		<FrameworkGuide
			library={MARKETING_CONTENT}
			family="porter-five-forces"
			labels={createFrameworkLabelRecord(TOKEN_MARKETING_PORTER_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
