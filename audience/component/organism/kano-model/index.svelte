<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { mergeFrameworkBlockValues } from '$stylist/marketing/function/merge/framework-block-values';
	import { TOKEN_AUDIENCE_KANO_MODEL_ZONE } from '$stylist/audience/const/array/kano-model-zone';
	import { AUDIENCE_KANO_MODEL_MESSAGE } from '$stylist/audience/const/record/kano-model-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeKanoModel } from '$stylist/audience/interface/recipe/kano-model';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = '',
		values
	}: RecipeKanoModel = $props();
	const t = useMessage(AUDIENCE_KANO_MODEL_MESSAGE);
	const blocks = $derived(
		mergeFrameworkBlockValues(
			createMarketingFrameworkBlocks(TOKEN_AUDIENCE_KANO_MODEL_ZONE, entries, t, {
				attractive: 'positive',
				reverse: 'negative'
			}),
			values
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-kano-model', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={3} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={AUDIENCE_CONTENT}
			family="kano-model"
			labels={createFrameworkLabelRecord(TOKEN_AUDIENCE_KANO_MODEL_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
