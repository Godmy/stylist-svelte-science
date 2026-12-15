<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { VISUAL_DESIGN_CONTENT } from '$stylist/visual-design/const/record/visual-design-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_VISUAL_DESIGN_MOODBOARD_ZONE } from '$stylist/visual-design/const/array/moodboard-zone';
	import { VISUAL_DESIGN_MOODBOARD_MESSAGE } from '$stylist/visual-design/const/record/moodboard-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeMoodboard } from '$stylist/visual-design/interface/recipe/moodboard';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeMoodboard = $props();
	const t = useMessage(VISUAL_DESIGN_MOODBOARD_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_VISUAL_DESIGN_MOODBOARD_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['visual-design-moodboard', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={3} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={VISUAL_DESIGN_CONTENT}
			family="moodboard"
			labels={createFrameworkLabelRecord(TOKEN_VISUAL_DESIGN_MOODBOARD_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
