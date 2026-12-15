<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { STORYTELLING_CONTENT } from '$stylist/storytelling/const/record/storytelling-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_STORYTELLING_HEROS_JOURNEY_ZONE } from '$stylist/storytelling/const/array/heros-journey-zone';
	import { STORYTELLING_HEROS_JOURNEY_MESSAGE } from '$stylist/storytelling/const/record/heros-journey-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeHerosJourney } from '$stylist/storytelling/interface/recipe/heros-journey';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		subject
	}: RecipeHerosJourney = $props();
	const t = useMessage(STORYTELLING_HEROS_JOURNEY_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_STORYTELLING_HEROS_JOURNEY_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['storytelling-heros-journey', className].filter(Boolean).join(' ')}
>
	<RadialLayout
		{blocks}
		shape="wheel"
		centerTitle={subject ?? t('center')}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={STORYTELLING_CONTENT}
			family="heros-journey"
			labels={createFrameworkLabelRecord(TOKEN_STORYTELLING_HEROS_JOURNEY_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
