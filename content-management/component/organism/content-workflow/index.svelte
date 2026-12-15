<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { CONTENT_MANAGEMENT_CONTENT } from '$stylist/content-management/const/record/content-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import TimelineLayout from '$stylist/layout/component/organism/timeline-layout/index.svelte';
	import { createFrameworkLabels } from '$stylist/marketing/function/create/framework-labels';
	import { TOKEN_CONTENT_MANAGEMENT_CONTENT_WORKFLOW_ZONE } from '$stylist/content-management/const/array/content-workflow-zone';
	import { CONTENT_MANAGEMENT_CONTENT_WORKFLOW_MESSAGE } from '$stylist/content-management/const/record/content-workflow-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeContentWorkflow } from '$stylist/content-management/interface/recipe/content-workflow';

	let {
		guide = true,
		items,
		lanes,
		title,
		description,
		class: className = ''
	}: RecipeContentWorkflow = $props();
	const t = useMessage(CONTENT_MANAGEMENT_CONTENT_WORKFLOW_MESSAGE);
	const stages = $derived(
		lanes ?? createFrameworkLabels(TOKEN_CONTENT_MANAGEMENT_CONTENT_WORKFLOW_ZONE, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['content-management-content-workflow', className].filter(Boolean).join(' ')}
>
	<TimelineLayout {items} mode="kanban" lanes={stages} />
	{#if guide}
		<FrameworkGuide
			library={CONTENT_MANAGEMENT_CONTENT}
			family="content-workflow"
			labels={createFrameworkLabelRecord(TOKEN_CONTENT_MANAGEMENT_CONTENT_WORKFLOW_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
