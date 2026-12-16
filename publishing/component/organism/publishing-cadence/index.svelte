<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
	import Text from '$stylist/typography/component/atom/text/index.svelte';
	import { createPublishingCadenceScores } from '$stylist/publishing/function/create/publishing-cadence-scores';
	import { PUBLISHING_CONTENT } from '$stylist/publishing/const/record/publishing-content';
	import { PUBLISHING_PUBLISHING_CADENCE_MESSAGE } from '$stylist/publishing/const/record/publishing-cadence-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipePublishingCadence } from '$stylist/publishing/interface/recipe/publishing-cadence';

	let {
		guide = true,
		mediaPlan,
		placements,
		title,
		description,
		class: className = ''
	}: RecipePublishingCadence = $props();
	const t = useMessage(PUBLISHING_PUBLISHING_CADENCE_MESSAGE);
	const items = $derived(createPublishingCadenceScores(mediaPlan, placements, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['publishing-cadence', className].filter(Boolean).join(' ')}
>
	{#if items.length}
		<ScaleLayout {items} summaryLabel={t('summary')} />
	{:else}
		<Text text={t('empty')} block />
	{/if}
	{#if guide}
		<FrameworkGuide library={PUBLISHING_CONTENT} family="publishing-cadence" />
	{/if}
</FrameworkPanel>
