import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/svelte';
import InfoStyleChecker from '$stylist/copywriting/component/organism/info-style-checker/index.svelte';
import AidaFormula from '$stylist/copywriting/component/organism/aida-formula/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

describe('copywriting formulas', () => {
	it('flags empty words of the info style', () => {
		render(InfoStyleChecker, { values: { text: 'A very unique service.' } });
		const failed = [...document.querySelectorAll('[data-ok="false"]')].map(
			(item) => item.textContent
		);
		expect(failed.join(' ')).toContain('very');
		expect(failed.join(' ')).toContain('unique');
	});

	it('writes AIDA block by block in the locale', () => {
		render(AidaFormula, { props: {}, context: ru() });
		expect(screen.getByRole('region', { name: 'Формула AIDA' })).not.toBeNull();
		expect(screen.getByLabelText('Внимание')).not.toBeNull();
		expect(document.querySelectorAll('.input-structured-text__block')).toHaveLength(4);
	});
});
