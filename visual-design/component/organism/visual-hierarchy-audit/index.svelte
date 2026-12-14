<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
	import { createFrameworkScores } from '$stylist/marketing/function/create/framework-scores';
	import { TOKEN_VISUAL_DESIGN_VISUAL_HIERARCHY_AUDIT_ZONE } from '$stylist/visual-design/const/array/visual-hierarchy-audit-zone';
	import { VISUAL_DESIGN_VISUAL_HIERARCHY_AUDIT_MESSAGE } from '$stylist/visual-design/const/record/visual-hierarchy-audit-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeVisualHierarchyAudit } from '$stylist/visual-design/interface/recipe/visual-hierarchy-audit';

	let {
		scores,
		subject,
		title,
		description,
		class: className = ''
	}: RecipeVisualHierarchyAudit = $props();
	const t = useMessage(VISUAL_DESIGN_VISUAL_HIERARCHY_AUDIT_MESSAGE);
	const items = $derived(
		createFrameworkScores(TOKEN_VISUAL_DESIGN_VISUAL_HIERARCHY_AUDIT_ZONE, scores, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={subject ?? description ?? t('description')}
	class={['visual-design-visual-hierarchy-audit', className].filter(Boolean).join(' ')}
>
	<ScaleLayout {items} max={5} summaryLabel={t('average')} />
</FrameworkPanel>
