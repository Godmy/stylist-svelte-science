<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { STORYTELLING_CONTENT } from '$stylist/storytelling/const/record/storytelling-content';
	import GraphLayout from '$stylist/layout/component/organism/graph-layout/index.svelte';
	import { STORYTELLING_ARGUMENT_MAP_MESSAGE } from '$stylist/storytelling/const/record/argument-map-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeArgumentMap } from '$stylist/storytelling/interface/recipe/argument-map';

	let {
		guide = true,
		steps,
		links,
		title,
		description,
		block,
		class: className = ''
	}: RecipeArgumentMap = $props();
	const t = useMessage(STORYTELLING_ARGUMENT_MAP_MESSAGE);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['storytelling-argument-map', className].filter(Boolean).join(' ')}
>
	<GraphLayout blocks={steps} {links} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide library={STORYTELLING_CONTENT} family="argument-map" />
	{/if}
</FrameworkPanel>
