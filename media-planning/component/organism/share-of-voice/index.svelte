<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { MEDIA_PLANNING_CONTENT } from '$stylist/media-planning/const/record/media-planning-content';
	import MetricCalculator from '$stylist/analytics/component/organism/metric-calculator/index.svelte';
	import { createMetricFields } from '$stylist/analytics/function/create/metric-fields';
	import { createMetricResults } from '$stylist/analytics/function/create/metric-results';
	import { countShareOfVoice } from '$stylist/media-planning/function/count/share-of-voice';
	import { MEDIA_PLANNING_SHARE_OF_VOICE_METRIC } from '$stylist/media-planning/const/preset/share-of-voice-metric';
	import { MEDIA_PLANNING_SHARE_OF_VOICE_MESSAGE } from '$stylist/media-planning/const/record/share-of-voice-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeShareOfVoice } from '$stylist/media-planning/interface/recipe/share-of-voice';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeShareOfVoice = $props();
	const t = useMessage(MEDIA_PLANNING_SHARE_OF_VOICE_MESSAGE);
	const fields = $derived(
		createMetricFields(MEDIA_PLANNING_SHARE_OF_VOICE_METRIC.fields, values, t)
	);
	const results = $derived(createMetricResults(MEDIA_PLANNING_SHARE_OF_VOICE_METRIC.results, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['media-planning-share-of-voice', className].filter(Boolean).join(' ')}
>
	<MetricCalculator {fields} {results} compute={countShareOfVoice} {onchange} />
	{#if guide}
		<FrameworkGuide library={MEDIA_PLANNING_CONTENT} family="share-of-voice" />
	{/if}
</FrameworkPanel>
