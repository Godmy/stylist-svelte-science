<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { SEMIOTICS_CONTENT } from '$stylist/semiotics/const/record/semiotics-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import RadialLayout from '$stylist/layout/component/organism/radial-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_SEMIOTICS_PEIRCE_SIGN_ANALYSIS_ZONE } from '$stylist/semiotics/const/array/peirce-sign-analysis-zone';
	import { SEMIOTICS_PEIRCE_SIGN_ANALYSIS_MESSAGE } from '$stylist/semiotics/const/record/peirce-sign-analysis-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipePeirceSignAnalysis } from '$stylist/semiotics/interface/recipe/peirce-sign-analysis';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		subject
	}: RecipePeirceSignAnalysis = $props();
	const t = useMessage(SEMIOTICS_PEIRCE_SIGN_ANALYSIS_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_SEMIOTICS_PEIRCE_SIGN_ANALYSIS_ZONE, entries, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['semiotics-peirce-sign-analysis', className].filter(Boolean).join(' ')}
>
	<RadialLayout
		{blocks}
		shape="polygon"
		centerTitle={subject ?? t('center')}
		empty={t('empty')}
		{block}
	/>
	{#if guide}
		<FrameworkGuide
			library={SEMIOTICS_CONTENT}
			family="peirce-sign-analysis"
			labels={createFrameworkLabelRecord(TOKEN_SEMIOTICS_PEIRCE_SIGN_ANALYSIS_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
