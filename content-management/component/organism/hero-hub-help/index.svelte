<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { CONTENT_MANAGEMENT_CONTENT } from '$stylist/content-management/const/record/content-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import PyramidLayout from '$stylist/layout/component/organism/pyramid-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_CONTENT_MANAGEMENT_HERO_HUB_HELP_ZONE } from '$stylist/content-management/const/array/hero-hub-help-zone';
	import { CONTENT_MANAGEMENT_HERO_HUB_HELP_MESSAGE } from '$stylist/content-management/const/record/hero-hub-help-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeHeroHubHelp } from '$stylist/content-management/interface/recipe/hero-hub-help';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeHeroHubHelp = $props();
	const t = useMessage(CONTENT_MANAGEMENT_HERO_HUB_HELP_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_CONTENT_MANAGEMENT_HERO_HUB_HELP_ZONE, entries, t, {
			hero: 'accent'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['content-management-hero-hub-help', className].filter(Boolean).join(' ')}
>
	<PyramidLayout {blocks} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={CONTENT_MANAGEMENT_CONTENT}
			family="hero-hub-help"
			labels={createFrameworkLabelRecord(TOKEN_CONTENT_MANAGEMENT_HERO_HUB_HELP_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
