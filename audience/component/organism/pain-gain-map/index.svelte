<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import CardsLayout from '$stylist/layout/component/organism/cards-layout/index.svelte';
	import { createFrameworkCards } from '$stylist/marketing/function/create/framework-cards';
	import { TOKEN_AUDIENCE_PAIN_GAIN_MAP_FIELD } from '$stylist/audience/const/array/pain-gain-map-field';
	import { AUDIENCE_PAIN_GAIN_MAP_MESSAGE } from '$stylist/audience/const/record/pain-gain-map-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipePainGainMap } from '$stylist/audience/interface/recipe/pain-gain-map';

	let {
		guide = true,
		segments,
		columns = 2,
		title,
		description,
		class: className = ''
	}: RecipePainGainMap = $props();
	const t = useMessage(AUDIENCE_PAIN_GAIN_MAP_MESSAGE);
	const cards = $derived(createFrameworkCards(segments, TOKEN_AUDIENCE_PAIN_GAIN_MAP_FIELD, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-pain-gain-map', className].filter(Boolean).join(' ')}
>
	<CardsLayout {cards} {columns} empty={t('empty')} />
	{#if guide}
		<FrameworkGuide library={AUDIENCE_CONTENT} family="pain-gain-map" />
	{/if}
</FrameworkPanel>
