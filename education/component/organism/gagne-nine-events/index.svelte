<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { EDUCATION_CONTENT } from '$stylist/education/const/record/education-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import FlowLayout from '$stylist/layout/component/organism/flow-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_EDUCATION_GAGNE_NINE_EVENTS_ZONE } from '$stylist/education/const/array/gagne-nine-events-zone';
	import { EDUCATION_GAGNE_NINE_EVENTS_MESSAGE } from '$stylist/education/const/record/gagne-nine-events-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeGagneNineEvents } from '$stylist/education/interface/recipe/gagne-nine-events';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeGagneNineEvents = $props();
	const t = useMessage(EDUCATION_GAGNE_NINE_EVENTS_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_EDUCATION_GAGNE_NINE_EVENTS_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['education-gagne-nine-events', className].filter(Boolean).join(' ')}
>
	<FlowLayout {blocks} direction="column" empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={EDUCATION_CONTENT}
			family="gagne-nine-events"
			labels={createFrameworkLabelRecord(TOKEN_EDUCATION_GAGNE_NINE_EVENTS_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
