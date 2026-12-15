<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { SEMIOTICS_CONTENT } from '$stylist/semiotics/const/record/semiotics-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_SEMIOTICS_GREIMAS_SEMIOTIC_SQUARE_ZONE } from '$stylist/semiotics/const/array/greimas-semiotic-square-zone';
	import { SEMIOTICS_GREIMAS_SEMIOTIC_SQUARE_MESSAGE } from '$stylist/semiotics/const/record/greimas-semiotic-square-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeGreimasSemioticSquare } from '$stylist/semiotics/interface/recipe/greimas-semiotic-square';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeGreimasSemioticSquare = $props();
	const t = useMessage(SEMIOTICS_GREIMAS_SEMIOTIC_SQUARE_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_SEMIOTICS_GREIMAS_SEMIOTIC_SQUARE_ZONE, entries, t, {
			s1: 'accent',
			s2: 'accent'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['semiotics-greimas-semiotic-square', className].filter(Boolean).join(' ')}
>
	<MatrixLayout
		{blocks}
		columns={2}
		rowLabels={[t('contraries'), t('subcontraries')]}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={SEMIOTICS_CONTENT}
			family="greimas-semiotic-square"
			labels={createFrameworkLabelRecord(TOKEN_SEMIOTICS_GREIMAS_SEMIOTIC_SQUARE_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
