<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_STORYTELLING_STORY_BRAND_ZONE } from '$stylist/storytelling/const/array/story-brand-zone';
	import { STORYTELLING_STORY_BRAND_MESSAGE } from '$stylist/storytelling/const/record/story-brand-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeStoryBrand } from '$stylist/storytelling/interface/recipe/story-brand';

	let { entries, title, description, block, class: className = '' }: RecipeStoryBrand = $props();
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
</FrameworkPanel>
