<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { CONTENT_MANAGEMENT_CONTENT } from '$stylist/content-management/const/record/content-management-content';
	import TimelineLayout from '$stylist/layout/component/organism/timeline-layout/index.svelte';
	import { CONTENT_MANAGEMENT_CONTENT_PLAN_MESSAGE } from '$stylist/content-management/const/record/content-plan-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeContentPlan } from '$stylist/content-management/interface/recipe/content-plan';

	let {
		guide = true,
		items,
		title,
		description,
		class: className = ''
	}: RecipeContentPlan = $props();
	const t = useMessage(CONTENT_MANAGEMENT_CONTENT_PLAN_MESSAGE);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['content-management-content-plan', className].filter(Boolean).join(' ')}
>
	<TimelineLayout {items} mode="gantt" />
	{#if guide}
		<FrameworkGuide library={CONTENT_MANAGEMENT_CONTENT} family="content-plan" />
	{/if}
</FrameworkPanel>
