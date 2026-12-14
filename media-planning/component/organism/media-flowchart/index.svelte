<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import TimelineLayout from '$stylist/layout/component/organism/timeline-layout/index.svelte';
	import { MEDIA_PLANNING_MEDIA_FLOWCHART_MESSAGE } from '$stylist/media-planning/const/record/media-flowchart-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeMediaFlowchart } from '$stylist/media-planning/interface/recipe/media-flowchart';

	let { items, title, description, class: className = '' }: RecipeMediaFlowchart = $props();
	const t = useMessage(MEDIA_PLANNING_MEDIA_FLOWCHART_MESSAGE);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['media-planning-media-flowchart', className].filter(Boolean).join(' ')}
>
	<TimelineLayout {items} mode="gantt" />
</FrameworkPanel>
