<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { COPYWRITING_CONTENT } from '$stylist/copywriting/const/record/copywriting-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_COPYWRITING_SCHWARTZ_AWARENESS_LEVELS_ZONE } from '$stylist/copywriting/const/array/schwartz-awareness-levels-zone';
	import { COPYWRITING_SCHWARTZ_AWARENESS_LEVELS_MESSAGE } from '$stylist/copywriting/const/record/schwartz-awareness-levels-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeSchwartzAwarenessLevels } from '$stylist/copywriting/interface/recipe/schwartz-awareness-levels';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeSchwartzAwarenessLevels = $props();
	const t = useMessage(COPYWRITING_SCHWARTZ_AWARENESS_LEVELS_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_COPYWRITING_SCHWARTZ_AWARENESS_LEVELS_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['copywriting-schwartz-awareness-levels', className].filter(Boolean).join(' ')}
>
	<FlowLayout {blocks} variant="funnel" empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={COPYWRITING_CONTENT}
			family="schwartz-awareness-levels"
			labels={createFrameworkLabelRecord(TOKEN_COPYWRITING_SCHWARTZ_AWARENESS_LEVELS_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
