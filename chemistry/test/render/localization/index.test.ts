import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import PeriodicElementDetailCard from '$stylist/chemistry/component/organism/periodic-element-detail-card/index.svelte';
import PeriodicElementLightInteraction from '$stylist/chemistry/component/molecule/periodic-element-light-interaction/index.svelte';
import { PERIODIC_ELEMENTS } from '$stylist/chemistry/const/array/periodic-elements';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

describe('chemistry localization', () => {
	it('translates labels, categories and states, keeping curated English texts', () => {
		const helium = PERIODIC_ELEMENTS.find((element) => element.symbol === 'He')!;
		render(PeriodicElementDetailCard, { props: { element: helium }, context: ru() });
		const text = document.body.textContent ?? '';
		expect(text).toContain('Благородный газ');
		expect(text).toContain('Атомный номер');
		expect(text).toContain('газ');
		expect(text).toContain('Основные применения');
		expect(text).toContain('A noble gas with very low reactivity');
	});

	it('picks the provider language from LocalizedText data', () => {
		const interaction = {
			spectralSignature: { en: 'Visible lines', ru: 'Видимые линии' },
			absorptionBehavior: 'Plain English stays',
			activationBehavior: 'Heat',
			photoresponse: 'Glow',
			diagnosticLines: [{ en: 'line', ru: 'линия' }],
			applications: ['Lamps']
		};
		render(PeriodicElementLightInteraction, { props: { interaction }, context: ru() });
		const text = document.body.textContent ?? '';
		expect(text).toContain('Видимые линии');
		expect(text).toContain('линия');
		expect(text).toContain('Plain English stays');
		expect(text).toContain('Спектральная подпись');
		cleanup();

		render(PeriodicElementLightInteraction, { props: { interaction } });
		expect(document.body.textContent).toContain('Visible lines');
	});
});
