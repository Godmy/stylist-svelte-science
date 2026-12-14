import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/svelte';
import AbtestConfigurator from '$stylist/marketing/component/organism/abtest-configurator/index.svelte';
import TrafficAnalytics from '$stylist/marketing/component/organism/traffic-analytics/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

const traffic = {
	totalVisitors: 12345,
	uniqueVisitors: 9000,
	pageViews: 30000,
	timeOnPage: '2m',
	bounceRate: 35,
	trafficSources: [],
	trafficData: []
};

describe('marketing localization', () => {
	it('translates the configurator, its defaults and validation messages', async () => {
		render(AbtestConfigurator, { context: ru() });
		const text = () => document.body.textContent ?? '';
		expect(text()).toContain('Настройка A/B-теста');
		expect(text()).toContain('Контроль');
		expect(text()).toContain('Аудитория: Все пользователи');
		expect(text()).toContain('Черновик');

		const name = screen.getByLabelText('Название теста') as HTMLInputElement;
		await fireEvent.input(name, { target: { value: '   ' } });
		await fireEvent.click(screen.getByRole('button', { name: /Сохранить черновик/ }));
		expect(text()).toContain('Укажите название');
	});

	it('formats traffic numbers for the locale and keeps English without a provider', () => {
		render(TrafficAnalytics, { props: traffic });
		expect(document.body.textContent).toContain('Traffic Analytics');
		expect(document.body.textContent).toContain('12,345');
		cleanup();

		render(TrafficAnalytics, { props: traffic, context: ru() });
		expect(document.body.textContent).toContain('Аналитика трафика');
		expect(document.body.textContent).toMatch(/12\s345/);
		expect(screen.getByRole('combobox').getAttribute('aria-label')).toBe('Период');
	});
});
