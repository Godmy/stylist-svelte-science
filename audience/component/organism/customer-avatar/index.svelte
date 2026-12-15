<script lang="ts">
	import FrameworkPanel from '$stylist/marketing/component/molecule/framework-panel/index.svelte';
	import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
	import { AUDIENCE_CONTENT } from '$stylist/audience/const/record/audience-content';
	import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
	import MatrixLayout from '$stylist/layout/component/organism/matrix-layout/index.svelte';
	import { createMarketingFrameworkBlocks } from '$stylist/marketing/function/create/framework-blocks';
	import { TOKEN_AUDIENCE_CUSTOMER_AVATAR_ZONE } from '$stylist/audience/const/array/customer-avatar-zone';
	import { AUDIENCE_CUSTOMER_AVATAR_MESSAGE } from '$stylist/audience/const/record/customer-avatar-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import type { RecipeCustomerAvatar } from '$stylist/audience/interface/recipe/customer-avatar';

	let {
		guide = true,
		entries,
		title,
		description,
		block,
		class: className = ''
	}: RecipeCustomerAvatar = $props();
	const t = useMessage(AUDIENCE_CUSTOMER_AVATAR_MESSAGE);
	const blocks = $derived(
		createMarketingFrameworkBlocks(TOKEN_AUDIENCE_CUSTOMER_AVATAR_ZONE, entries, t, {
			pains: 'negative',
			fears: 'negative',
			desires: 'positive'
		})
	);
</script>

<FrameworkPanel
	title={title ?? t('title')}
	description={description ?? t('description')}
	class={['audience-customer-avatar', className].filter(Boolean).join(' ')}
>
	<MatrixLayout {blocks} columns={3} empty={t('empty')} {block} />
	{#if guide}
		<FrameworkGuide
			library={AUDIENCE_CONTENT}
			family="customer-avatar"
			labels={createFrameworkLabelRecord(TOKEN_AUDIENCE_CUSTOMER_AVATAR_ZONE, t)}
		/>
	{/if}
</FrameworkPanel>
