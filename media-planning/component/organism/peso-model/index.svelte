<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MEDIA_PLANNING_CONTENT } from '$stylist/media-planning/const/record/media-planning-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_MEDIA_PLANNING_PESO_MODEL_ZONE } from '$stylist/media-planning/const/array/peso-model-zone';
	import { MEDIA_PLANNING_PESO_MODEL_MESSAGE } from '$stylist/media-planning/const/record/peso-model-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipePesoModel } from '$stylist/media-planning/interface/recipe/peso-model';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipePesoModel = $props();
	const t = useMessage(MEDIA_PLANNING_PESO_MODEL_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_MEDIA_PLANNING_PESO_MODEL_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['media-planning-peso-model', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={2} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={MEDIA_PLANNING_CONTENT}
			family="peso-model"
			labels={createFrameworkLabelRecord(TOKEN_MEDIA_PLANNING_PESO_MODEL_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
