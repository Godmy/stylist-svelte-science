<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import PyramidLayout from '$stylist/layout/component/organism/pyramid-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_EDUCATION_KIRKPATRICK_MODEL_ZONE } from '$stylist/education/const/array/kirkpatrick-model-zone';
	import { EDUCATION_KIRKPATRICK_MODEL_MESSAGE } from '$stylist/education/const/record/kirkpatrick-model-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeKirkpatrickModel } from '$stylist/education/interface/recipe/kirkpatrick-model';

	let {
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeKirkpatrickModel = $props();
	const t = useMessage(EDUCATION_KIRKPATRICK_MODEL_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_EDUCATION_KIRKPATRICK_MODEL_ZONE, entries, t, {
			results: 'accent'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['education-kirkpatrick-model', className].filter(Boolean).join(' ')}
>
	<PyramidLayout {blocks} empty={t('empty')} {block} />
</FrameworkPanel>
