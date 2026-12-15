<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import StructuredTextEditor from '$stylist/input/component/organism/structured-text-editor/index.svelte';
	import { createFrameworkTextBlocks } from '$stylist/marketing/function/create/framework-text-blocks';
	import { TOKEN_AUDIENCE_MOM_TEST_INTERVIEW_ZONE } from '$stylist/audience/const/array/mom-test-interview-zone';
	import { AUDIENCE_MOM_TEST_INTERVIEW_RULE } from '$stylist/audience/const/record/mom-test-interview-rule';
	import { AUDIENCE_MOM_TEST_INTERVIEW_MESSAGE } from '$stylist/audience/const/record/mom-test-interview-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeMomTestInterview } from '$stylist/audience/interface/recipe/mom-test-interview';

	let {
		guide = true,
		values,
		onchange,
		title,
		description,
		class: className = ''
	}: RecipeMomTestInterview = $props();
	const t = useMessage(AUDIENCE_MOM_TEST_INTERVIEW_MESSAGE);
	const blocks = $derived(
		createFrameworkTextBlocks(
			TOKEN_AUDIENCE_MOM_TEST_INTERVIEW_ZONE,
			t,
			AUDIENCE_MOM_TEST_INTERVIEW_RULE
		)
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-mom-test-interview', className].filter(Boolean).join(' ')}
>
	<StructuredTextEditor {blocks} {values} {onchange} label={title ?? t('title')} />
	{#if guide}
		<FrameworkGuide
			library={AUDIENCE_CONTENT}
			family="mom-test-interview"
			labels={createFrameworkLabelRecord(TOKEN_AUDIENCE_MOM_TEST_INTERVIEW_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
