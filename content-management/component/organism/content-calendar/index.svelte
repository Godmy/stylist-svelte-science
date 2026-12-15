<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { CONTENT_MANAGEMENT_CONTENT } from '$stylist/content-management/const/record/content-management-content';
	import TimelineLayout from '$stylist/layout/component/organism/timeline-layout/index.svelte';
	import { CONTENT_MANAGEMENT_CONTENT_CALENDAR_MESSAGE } from '$stylist/content-management/const/record/content-calendar-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeContentCalendar } from '$stylist/content-management/interface/recipe/content-calendar';

	let {
		guide = true,
		items,
		title,
		description,
		class: className = ''
	}: RecipeContentCalendar = $props();
	const t = useMessage(CONTENT_MANAGEMENT_CONTENT_CALENDAR_MESSAGE);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['content-management-content-calendar', className].filter(Boolean).join(' ')}
>
	<TimelineLayout {items} mode="calendar" />
	{#if guide}
		<FrameworkGuide library={CONTENT_MANAGEMENT_CONTENT} family="content-calendar" />
	{/if}
</FrameworkPanel>
