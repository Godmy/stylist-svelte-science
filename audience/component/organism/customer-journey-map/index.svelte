<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createAudienceCustomerJourneyBlocks } from '$stylist/audience/function/create/customer-journey-blocks';
	import { TOKEN_AUDIENCE_CUSTOMER_JOURNEY_MAP_ZONE } from '$stylist/audience/const/array/customer-journey-map-zone';
	import { AUDIENCE_CUSTOMER_JOURNEY_MAP_MESSAGE } from '$stylist/audience/const/record/customer-journey-map-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeCustomerJourneyMap } from '$stylist/audience/interface/recipe/customer-journey-map';

	let {
		guide = true,
		stages,
		rows = [...TOKEN_AUDIENCE_CUSTOMER_JOURNEY_MAP_ZONE],
		title,
		description,
		block,
		class: className = ''
	}: RecipeCustomerJourneyMap = $props();
	const t = useMessage(AUDIENCE_CUSTOMER_JOURNEY_MAP_MESSAGE);
	const blocks = $derived(createAudienceCustomerJourneyBlocks(stages, rows, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-customer-journey-map', className].filter(Boolean).join(' ')}
>
	<MatrixLayout
		{blocks}
		columns={Math.max(1, stages.length)}
		columnLabels={stages.map((stage) => stage.title)}
		xAxis={t('stages')}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={AUDIENCE_CONTENT}
			family="customer-journey-map"
			labels={createFrameworkLabelRecord(TOKEN_AUDIENCE_CUSTOMER_JOURNEY_MAP_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
