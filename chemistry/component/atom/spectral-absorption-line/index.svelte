<script lang="ts">
	import type { RecipeSpectralAbsorptionLine } from '$stylist/chemistry/interface/recipe/spectral-absorption-line';

	import createSpectralAbsorptionLineComponentState from '$stylist/chemistry/component/atom/spectral-absorption-line/state.svelte';

	let props: RecipeSpectralAbsorptionLine = $props();

	const state = createSpectralAbsorptionLineComponentState(() => props);
</script>

<span
	{...state.restProps}
	class="c-spectral-absorption-line {props.class ?? ''}"
	style:left={`${state.position}%`}
	style:width={`${state.width}px`}
	style:opacity={state.opacity}
	title={state.t('title', { label: props.line.label, value: props.line.wavelength })}
	aria-label={state.t('label', { label: props.line.label, value: props.line.wavelength })}
></span>

<style>
	.c-spectral-absorption-line {
		position: absolute;
		top: 0;
		bottom: 0;
		display: block;
		border-radius: 999px;
		background: #080808;
		box-shadow: 0 0 0 1px rgb(255 255 255 / 0.08);
		transform: translateX(-50%);
	}
</style>
