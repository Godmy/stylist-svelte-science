<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { UX_CONTENT } from '$stylist/ux/const/record/ux-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import ScaleLayout from '$stylist/layout/component/organism/scale-layout/index.svelte';
	import { createFrameworkScores } from '$stylist/marketing/function/create/framework-scores';
	import { TOKEN_UX_WCAG_ACCESSIBILITY_AUDIT_ZONE } from '$stylist/ux/const/array/wcag-accessibility-audit-zone';
	import { UX_WCAG_ACCESSIBILITY_AUDIT_MESSAGE } from '$stylist/ux/const/record/wcag-accessibility-audit-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeWcagAccessibilityAudit } from '$stylist/ux/interface/recipe/wcag-accessibility-audit';

	let {
		guide = true,
		scores,
		subject,
		title,
		description,
		class: className = ''
	}: RecipeWcagAccessibilityAudit = $props();
	const t = useMessage(UX_WCAG_ACCESSIBILITY_AUDIT_MESSAGE);
	const items = $derived(createFrameworkScores(TOKEN_UX_WCAG_ACCESSIBILITY_AUDIT_ZONE, scores, t));
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={subject ?? description ?? t('description')}
	class={['ux-wcag-accessibility-audit', className].filter(Boolean).join(' ')}
>
	<ScaleLayout {items} max={5} summaryLabel={t('average')} />
	{#if guide}
		<FrameworkGuide
			library={UX_CONTENT}
			family="wcag-accessibility-audit"
			labels={createFrameworkLabelRecord(TOKEN_UX_WCAG_ACCESSIBILITY_AUDIT_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
