<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { BRAND_MANAGEMENT_CONTENT } from '$stylist/brand-management/const/record/brand-management-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
	import { createFrameworkScores } from '$stylist/marketing/function/create/framework-scores';
	import { TOKEN_BRAND_MANAGEMENT_TONE_OF_VOICE_ZONE } from '$stylist/brand-management/const/array/tone-of-voice-zone';
	import { BRAND_MANAGEMENT_TONE_OF_VOICE_MESSAGE } from '$stylist/brand-management/const/record/tone-of-voice-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeToneOfVoice } from '$stylist/brand-management/interface/recipe/tone-of-voice';

	let {
		guide = true,
		scores,
		subject,
		title,
		description,
		class: className = ''
	}: RecipeToneOfVoice = $props();
	const t = useMessage(BRAND_MANAGEMENT_TONE_OF_VOICE_MESSAGE);
	const items = $derived(
		createFrameworkScores(TOKEN_BRAND_MANAGEMENT_TONE_OF_VOICE_ZONE, scores, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={subject ?? description ?? t('description')}
	class={['brand-management-tone-of-voice', className].filter(Boolean).join(' ')}
>
	<ScaleLayout {items} max={5} summaryLabel={t('average')} />
	{#if guide}
		<FrameworkGuide
			library={BRAND_MANAGEMENT_CONTENT}
			family="tone-of-voice"
			labels={createFrameworkLabelRecord(TOKEN_BRAND_MANAGEMENT_TONE_OF_VOICE_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
