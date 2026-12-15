<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { STORYTELLING_CONTENT } from '$stylist/storytelling/const/record/storytelling-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_STORYTELLING_STORY_BRAND_ZONE } from '$stylist/storytelling/const/array/story-brand-zone';
	import { STORYTELLING_STORY_BRAND_MESSAGE } from '$stylist/storytelling/const/record/story-brand-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeStoryBrand } from '$stylist/storytelling/interface/recipe/story-brand';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeStoryBrand = $props();
	const t = useMessage(STORYTELLING_STORY_BRAND_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_STORYTELLING_STORY_BRAND_ZONE, entries, t, {
			success: 'positive',
			failure: 'negative',
			guide: 'accent'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['storytelling-story-brand', className].filter(Boolean).join(' ')}
>
	<FlowLayout {blocks} direction="column" empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={STORYTELLING_CONTENT}
			family="story-brand"
			labels={createFrameworkLabelRecord(TOKEN_STORYTELLING_STORY_BRAND_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
