import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import UnitEconomics from '$stylist/analytics/component/organism/unit-economics/index.svelte';
import AarrrMetrics from '$stylist/analytics/component/organism/aarrr-metrics/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

describe('analytics calculators', () => {
	it('recomputes outputs while typing and reports inputs', async () => {
		const onchange = vi.fn();
		render(UnitEconomics, { onchange });
		const output = () =>
			document.querySelector('[data-result="ltvCac"] output')?.textContent?.replace(/\s/g, '');
		expect(output()).toBe('3.5×');
		await fireEvent.input(screen.getByRole('spinbutton', { name: 'Customer acquisition cost' }), {
			target: { value: '14000' }
		});
		expect(output()).toBe('2×');
		expect(onchange).toHaveBeenLastCalledWith({ arppu: 2000, margin: 70, churn: 5, cac: 14000 });
	});

	it('shows a placeholder for values that cannot be computed', () => {
		render(UnitEconomics, { values: { churn: 0 } });
		expect(document.querySelector('[data-result="lifetime"] output')?.textContent?.trim()).toBe(
			'—'
		);
	});

	it('translates labels and shows funnel metrics', () => {
		render(AarrrMetrics, { props: { values: { acquisition: '12 000' } }, context: ru() });
		expect(screen.getByRole('region', { name: 'Пиратские метрики AARRR' })).not.toBeNull();
		expect(document.querySelector('[data-block="acquisition"]')?.textContent).toContain('12 000');
	});
});
