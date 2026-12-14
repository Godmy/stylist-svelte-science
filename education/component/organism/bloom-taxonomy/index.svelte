<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import PyramidLayout from '$stylist/layout/component/organism/pyramid-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_EDUCATION_BLOOM_TAXONOMY_ZONE } from '$stylist/education/const/array/bloom-taxonomy-zone';
	import { EDUCATION_BLOOM_TAXONOMY_MESSAGE } from '$stylist/education/const/record/bloom-taxonomy-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeBloomTaxonomy } from '$stylist/education/interface/recipe/bloom-taxonomy';

	let { entries, title, description, block, class: className = '' }: RecipeBloomTaxonomy = $props();
	const t = useMessage(EDUCATION_BLOOM_TAXONOMY_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_EDUCATION_BLOOM_TAXONOMY_ZONE, entries, t, {
			create: 'accent'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['education-bloom-taxonomy', className].filter(Boolean).join(' ')}
>
	<PyramidLayout {blocks} empty={t('empty')} {block} />
</FrameworkPanel>
