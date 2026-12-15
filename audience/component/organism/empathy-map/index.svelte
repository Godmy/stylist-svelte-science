<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_AUDIENCE_EMPATHY_MAP_ZONE } from '$stylist/audience/const/array/empathy-map-zone';
	import { AUDIENCE_EMPATHY_MAP_MESSAGE } from '$stylist/audience/const/record/empathy-map-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeEmpathyMap } from '$stylist/audience/interface/recipe/empathy-map';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeEmpathyMap = $props();
	const t = useMessage(AUDIENCE_EMPATHY_MAP_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_AUDIENCE_EMPATHY_MAP_ZONE, entries, t, {
			pains: 'negative',
			gains: 'positive'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-empathy-map', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={2} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={AUDIENCE_CONTENT}
			family="empathy-map"
			labels={createFrameworkLabelRecord(TOKEN_AUDIENCE_EMPATHY_MAP_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
