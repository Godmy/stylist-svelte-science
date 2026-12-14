<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import CardsLayout from '$stylist/layout/component/organism/cards-layout/index.svelte';
	import { createBuyerPersonaCards } from '$stylist/marketing/function/create/buyer-persona-cards';
	import { MARKETING_BUYER_PERSONA_MESSAGE } from '$stylist/marketing/const/record/buyer-persona-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeBuyerPersona } from '$stylist/marketing/interface/recipe/buyer-persona';

	let {
		personas,
		title,
		description,
		columns = 2,
		class: className = ''
	}: RecipeBuyerPersona = $props();
	const t = useMessage(MARKETING_BUYER_PERSONA_MESSAGE);
	const cards = $derived(createBuyerPersonaCards(personas, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['marketing-buyer-persona', className].filter(Boolean).join(' ')}
>
	<CardsLayout {cards} {columns} empty={t('empty')} />
</FrameworkPanel>
