import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/svelte';
import BrandArchetypes from '$stylist/brand-management/component/organism/brand-archetypes/index.svelte';
import KapfererIdentityPrism from '$stylist/brand-management/component/organism/kapferer-identity-prism/index.svelte';
import ToneOfVoice from '$stylist/brand-management/component/organism/tone-of-voice/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

describe('brand frameworks', () => {
	it('highlights the chosen archetype among twelve', () => {
		const view = render(BrandArchetypes, { selected: ['sage'] });
		expect(view.container.querySelectorAll('[data-block]')).toHaveLength(12);
		expect(view.container.querySelector('[data-block="sage"]')?.getAttribute('data-tone')).toBe(
			'accent'
		);
		expect(view.container.querySelector('[data-block="hero"]')?.getAttribute('data-tone')).toBe(
			'neutral'
		);
	});

	it('names the prism centre and translates facets', () => {
		render(KapfererIdentityPrism, { props: { subject: 'Northwind' }, context: ru() });
		expect(
			screen.getByRole('region', { name: 'Призма идентичности бренда Капферера' })
		).not.toBeNull();
		expect(document.body.textContent).toContain('Northwind');
		expect(document.body.textContent).toContain('Самоимидж');
	});

	it('rates the tone of voice on a five-point scale', () => {
		const view = render(ToneOfVoice, { scores: { humor: 2, formality: 4 } });
		expect(view.container.querySelectorAll('meter')).toHaveLength(5);
		expect(view.container.textContent).toContain('Average score');
	});
});
