<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MEDIA_PLANNING_CONTENT } from '$stylist/media-planning/const/record/media-planning-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { createSelectionTones } from '$stylist/marketing/function/create/selection-tones';
	import { TOKEN_MEDIA_PLANNING_SCHEDULING_STRATEGY_ZONE } from '$stylist/media-planning/const/array/scheduling-strategy-zone';
	import { MEDIA_PLANNING_SCHEDULING_STRATEGY_MESSAGE } from '$stylist/media-planning/const/record/scheduling-strategy-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeSchedulingStrategy } from '$stylist/media-planning/interface/recipe/scheduling-strategy';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		selected
	}: RecipeSchedulingStrategy = $props();
	const t = useMessage(MEDIA_PLANNING_SCHEDULING_STRATEGY_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(
			TOKEN_MEDIA_PLANNING_SCHEDULING_STRATEGY_ZONE,
			entries,
			t,
			createSelectionTones(selected)
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['media-planning-scheduling-strategy', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={3} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={MEDIA_PLANNING_CONTENT}
			family="scheduling-strategy"
			labels={createFrameworkLabelRecord(TOKEN_MEDIA_PLANNING_SCHEDULING_STRATEGY_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
