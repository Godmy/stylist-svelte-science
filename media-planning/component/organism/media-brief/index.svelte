<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MEDIA_PLANNING_CONTENT } from '$stylist/media-planning/const/record/media-planning-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_MEDIA_PLANNING_MEDIA_BRIEF_ZONE } from '$stylist/media-planning/const/array/media-brief-zone';
	import { MEDIA_PLANNING_MEDIA_BRIEF_RULE } from '$stylist/media-planning/const/record/media-brief-rule';
	import { MEDIA_PLANNING_MEDIA_BRIEF_MESSAGE } from '$stylist/media-planning/const/record/media-brief-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeMediaBrief } from '$stylist/media-planning/interface/recipe/media-brief';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeMediaBrief = $props();
	const t = useMessage(MEDIA_PLANNING_MEDIA_BRIEF_MESSAGE);
	const blocks = $derived(
		createFrameworkTextBlocks(
			TOKEN_MEDIA_PLANNING_MEDIA_BRIEF_ZONE,
			t,
			MEDIA_PLANNING_MEDIA_BRIEF_RULE
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['media-planning-media-brief', className].filter(Boolean).join(' ')}
>
	<StructuredTextEditor {blocks} {values} {onchange} label={title ?? t('title')} />
	{#if guide}
		<FrameworkGuide
			library={MEDIA_PLANNING_CONTENT}
			family="media-brief"
			labels={createFrameworkLabelRecord(TOKEN_MEDIA_PLANNING_MEDIA_BRIEF_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
