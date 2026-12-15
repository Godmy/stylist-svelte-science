<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { COPYWRITING_CONTENT } from '$stylist/copywriting/const/record/copywriting-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { createSelectionTones } from '$stylist/marketing/function/create/selection-tones';
	import { TOKEN_COPYWRITING_LEAD_TYPES_ZONE } from '$stylist/copywriting/const/array/lead-types-zone';
	import { COPYWRITING_LEAD_TYPES_MESSAGE } from '$stylist/copywriting/const/record/lead-types-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeLeadTypes } from '$stylist/copywriting/interface/recipe/lead-types';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		selected
	}: RecipeLeadTypes = $props();
	const t = useMessage(COPYWRITING_LEAD_TYPES_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(
			TOKEN_COPYWRITING_LEAD_TYPES_ZONE,
			entries,
			t,
			createSelectionTones(selected)
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['copywriting-lead-types', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={3} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={COPYWRITING_CONTENT}
			family="lead-types"
			labels={createFrameworkLabelRecord(TOKEN_COPYWRITING_LEAD_TYPES_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
