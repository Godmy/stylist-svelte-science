<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
	import { createFrameworkScores } from '$stylist/marketing/function/create/framework-scores';
	import { TOKEN_UX_NIELSEN_HEURISTICS_AUDIT_ZONE } from '$stylist/ux/const/array/nielsen-heuristics-audit-zone';
	import { UX_NIELSEN_HEURISTICS_AUDIT_MESSAGE } from '$stylist/ux/const/record/nielsen-heuristics-audit-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeNielsenHeuristicsAudit } from '$stylist/ux/interface/recipe/nielsen-heuristics-audit';

	let {
		scores,
		subject,
		title,
		description,
		class: className = ''
	}: RecipeNielsenHeuristicsAudit = $props();
	const t = useMessage(UX_NIELSEN_HEURISTICS_AUDIT_MESSAGE);
	const items = $derived(createFrameworkScores(TOKEN_UX_NIELSEN_HEURISTICS_AUDIT_ZONE, scores, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={subject ?? description ?? t('description')}
	class={['ux-nielsen-heuristics-audit', className].filter(Boolean).join(' ')}
>
	<ScaleLayout {items} max={5} summaryLabel={t('average')} />
</FrameworkPanel>
