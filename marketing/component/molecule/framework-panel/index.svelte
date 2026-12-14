<script lang="ts">
	import HtmlSection from '$stylist/html/component/organism/section/index.svelte';
	import HtmlDiv from '$stylist/html/component/organism/div/index.svelte';
	import Heading from '$stylist/typography/component/atom/heading/index.svelte';
	import Text from '$stylist/typography/component/atom/text/index.svelte';
	import type { RecipeFrameworkPanel } from '$stylist/marketing/interface/recipe/framework-panel';

	let { title, description, children, class: className = '' }: RecipeFrameworkPanel = $props();
	const headingId = $props.id();
</script>

<HtmlSection
	class={['marketing-framework-panel', className].filter(Boolean).join(' ')}
	aria-labelledby={headingId}
>
	<HtmlDiv class="marketing-framework-panel__header">
		<Heading level={3} text={title} id={headingId} class="marketing-framework-panel__title" />
		{#if description}
			<Text text={description} class="marketing-framework-panel__description" block />
		{/if}
	</HtmlDiv>
	{@render children()}
</HtmlSection>

<style>
	:global(.marketing-framework-panel) {
		display: grid;
		gap: var(--space-4);
		container-type: inline-size;
	}
	:global(.marketing-framework-panel__header) {
		display: grid;
		gap: var(--space-1);
	}
	:global(.marketing-framework-panel__title) {
		margin: 0;
	}
	:global(.marketing-framework-panel__description) {
		margin: 0;
		color: var(--color-text-secondary);
	}
</style>
