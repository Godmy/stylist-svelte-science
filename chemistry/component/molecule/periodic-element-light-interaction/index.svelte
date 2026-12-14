<script lang="ts">
	import type { RecipePeriodicElementLightInteraction } from '$stylist/chemistry/interface/recipe/periodic-element-light-interaction';

	import { CHEMISTRY_PERIODIC_ELEMENT_LIGHT_INTERACTION_MESSAGE } from '$stylist/chemistry/const/record/periodic-element-light-interaction-message';
	import { useMessage } from '$stylist/localization/function/hook/use-message';
	import { useLocale } from '$stylist/localization/function/hook/use-locale';
	import { pickLocalized } from '$stylist/localization/function/resolve/localized-text';
	import type { LocalizedText } from '$stylist/localization/type/object/localized-text';

	let props: RecipePeriodicElementLightInteraction = $props();
	const t = useMessage(CHEMISTRY_PERIODIC_ELEMENT_LIGHT_INTERACTION_MESSAGE);
	const locale = useLocale();
	const text = (value: LocalizedText | string) =>
		pickLocalized(value, locale.locale, locale.fallback);
</script>

<section class="c-periodic-element-light-interaction {props.class ?? ''}">
	<header>
		<p>{t('eyebrow')}</p>
		<h3>{t('title')}</h3>
	</header>

	<div class="c-periodic-element-light-interaction__grid">
		<article>
			<span>{t('signature')}</span>
			<p>{text(props.interaction.spectralSignature)}</p>
		</article>

		<article>
			<span>{t('absorption')}</span>
			<p>{text(props.interaction.absorptionBehavior)}</p>
		</article>

		<article>
			<span>{t('activation')}</span>
			<p>{text(props.interaction.activationBehavior)}</p>
		</article>

		<article>
			<span>{t('photoresponse')}</span>
			<p>{text(props.interaction.photoresponse)}</p>
		</article>
	</div>

	<div class="c-periodic-element-light-interaction__lists">
		<div>
			<h4>{t('lines')}</h4>
			<div>
				{#each props.interaction.diagnosticLines as line, lineIndex (lineIndex)}
					<span>{text(line)}</span>
				{/each}
			</div>
		</div>

		<div>
			<h4>{t('applications')}</h4>
			<div>
				{#each props.interaction.applications as application, applicationIndex (applicationIndex)}
					<span>{text(application)}</span>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.c-periodic-element-light-interaction {
		display: grid;
		gap: 0.75rem;
		padding: 0.85rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.5rem;
		background: color-mix(in srgb, var(--color-background-primary) 92%, #2d6f9f);
	}

	.c-periodic-element-light-interaction header,
	.c-periodic-element-light-interaction header p,
	.c-periodic-element-light-interaction header h3,
	.c-periodic-element-light-interaction article p,
	.c-periodic-element-light-interaction__lists h4 {
		margin: 0;
	}

	.c-periodic-element-light-interaction header p,
	.c-periodic-element-light-interaction article span {
		color: var(--color-text-secondary);
		font-family: var(--font-mono, monospace);
		font-size: 0.72rem;
		text-transform: uppercase;
	}

	.c-periodic-element-light-interaction header h3 {
		font-size: 1rem;
		font-weight: 650;
	}

	.c-periodic-element-light-interaction__grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: 0.55rem;
	}

	.c-periodic-element-light-interaction article {
		display: grid;
		gap: 0.25rem;
		min-width: 0;
		padding: 0.65rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 0.375rem;
		background: var(--color-background-primary);
	}

	.c-periodic-element-light-interaction article p {
		color: var(--color-text-primary);
		font-size: 0.84rem;
		line-height: 1.45;
	}

	.c-periodic-element-light-interaction__lists {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
		gap: 0.55rem;
	}

	.c-periodic-element-light-interaction__lists > div {
		display: grid;
		gap: 0.4rem;
	}

	.c-periodic-element-light-interaction__lists h4 {
		font-size: 0.82rem;
		font-weight: 650;
	}

	.c-periodic-element-light-interaction__lists div div {
		display: flex;
		flex-wrap: wrap;
		gap: 0.35rem;
	}

	.c-periodic-element-light-interaction__lists span {
		padding: 0.22rem 0.45rem;
		border: 1px solid var(--color-border-primary);
		border-radius: 999px;
		color: var(--color-text-secondary);
		font-family: var(--font-mono, monospace);
		font-size: 0.68rem;
	}
</style>
