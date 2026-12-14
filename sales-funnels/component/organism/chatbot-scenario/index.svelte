<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import GraphLayout from '$stylist/layout/component/organism/graph-layout/index.svelte';
	import { SALES_FUNNELS_CHATBOT_SCENARIO_MESSAGE } from '$stylist/sales-funnels/const/record/chatbot-scenario-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeChatbotScenario } from '$stylist/sales-funnels/interface/recipe/chatbot-scenario';

	let {
		steps,
		links,
		title,
		description,
		block,
		class: className = ''
	}: RecipeChatbotScenario = $props();
	const t = useMessage(SALES_FUNNELS_CHATBOT_SCENARIO_MESSAGE);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['sales-funnels-chatbot-scenario', className].filter(Boolean).join(' ')}
>
	<GraphLayout blocks={steps} {links} empty={t('empty')} {block} />
</FrameworkPanel>
