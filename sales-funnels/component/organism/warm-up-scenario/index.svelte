<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { SALES_FUNNELS_CONTENT } from '$stylist/sales-funnels/const/record/sales-funnels-content';
	import GraphLayout from '$stylist/layout/component/organism/graph-layout/index.svelte';
	import { SALES_FUNNELS_WARM_UP_SCENARIO_MESSAGE } from '$stylist/sales-funnels/const/record/warm-up-scenario-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeWarmUpScenario } from '$stylist/sales-funnels/interface/recipe/warm-up-scenario';

	let {
		guide = true,
		steps,
		links,
		title,
		description,
		block,
		class: className = ''
	}: RecipeWarmUpScenario = $props();
	const t = useMessage(SALES_FUNNELS_WARM_UP_SCENARIO_MESSAGE);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['sales-funnels-warm-up-scenario', className].filter(Boolean).join(' ')}
>
	<GraphLayout blocks={steps} {links} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide library={SALES_FUNNELS_CONTENT} family="warm-up-scenario" />
	{/if}
</FrameworkPanel>
