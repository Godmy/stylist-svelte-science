<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MEDIA_PLANNING_CONTENT } from '$stylist/media-planning/const/record/media-planning-content';
	import TimelineLayout from '$stylist/layout/component/organism/timeline-layout/index.svelte';
	import { MEDIA_PLANNING_MEDIA_FLOWCHART_MESSAGE } from '$stylist/media-planning/const/record/media-flowchart-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeMediaFlowchart } from '$stylist/media-planning/interface/recipe/media-flowchart';

	let {
		guide = true,
		items,
		title,
		description,
		class: className = ''
	}: RecipeMediaFlowchart = $props();
	const t = useMessage(MEDIA_PLANNING_MEDIA_FLOWCHART_MESSAGE);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['media-planning-media-flowchart', className].filter(Boolean).join(' ')}
>
	<TimelineLayout {items} mode="gantt" />
	{#if guide}
		<FrameworkGuide library={MEDIA_PLANNING_CONTENT} family="media-flowchart" />
	{/if}
</FrameworkPanel>
