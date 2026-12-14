<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
	import { createFrameworkScores } from '$stylist/marketing/function/create/framework-scores';
	import { TOKEN_CONTENT_MANAGEMENT_CONTENT_AUDIT_ZONE } from '$stylist/content-management/const/array/content-audit-zone';
	import { CONTENT_MANAGEMENT_CONTENT_AUDIT_MESSAGE } from '$stylist/content-management/const/record/content-audit-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeContentAudit } from '$stylist/content-management/interface/recipe/content-audit';

	let { scores, subject, title, description, class: className = '' }: RecipeContentAudit = $props();
	const t = useMessage(CONTENT_MANAGEMENT_CONTENT_AUDIT_MESSAGE);
	const items = $derived(
		createFrameworkScores(TOKEN_CONTENT_MANAGEMENT_CONTENT_AUDIT_ZONE, scores, t)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={subject ?? description ?? t('description')}
	class={['content-management-content-audit', className].filter(Boolean).join(' ')}
>
	<ScaleLayout {items} max={5} summaryLabel={t('average')} />
</FrameworkPanel>
