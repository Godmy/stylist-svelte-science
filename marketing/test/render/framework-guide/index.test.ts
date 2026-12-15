import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/svelte';
import FrameworkGuide from '$stylist/marketing/component/organism/framework-guide/index.svelte';
import SwotAnalysis from '$stylist/marketing/component/organism/swot-analysis/index.svelte';
import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const locale = (code: string) =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: code }]]);

describe('FrameworkGuide', () => {
	it('reads the English file, groups reference and practice, names zones', async () => {
		const view = render(FrameworkGuide, {
			library: MARKETING_CONTENT,
			family: 'swot-analysis',
			open: true,
			labels: { strengths: 'Strengths' }
		});
		expect(await screen.findByRole('heading', { name: 'Reference' })).not.toBeNull();
		expect(screen.getByRole('heading', { name: 'Practice' })).not.toBeNull();
		expect(screen.getByRole('heading', { name: 'Sources' })).not.toBeNull();
		expect(view.container.querySelector('[data-section="steps"] ol')).not.toBeNull();
		expect(view.container.querySelector('[data-section="example"] dt')?.textContent).toBe(
			'Strengths'
		);
		expect(view.container.querySelector('[data-status]')?.getAttribute('data-status')).toBe(
			'draft'
		);
		expect(view.container.textContent).toContain('Languages: en, ru');
	});

	it('follows the locale and falls back to English for a missing language', async () => {
		render(FrameworkGuide, {
			props: { library: MARKETING_CONTENT, family: 'pestle-analysis', open: true },
			context: locale('ru-RU')
		});
		expect(await screen.findByRole('heading', { name: 'Когда применять' })).not.toBeNull();
		cleanup();
		const view = render(FrameworkGuide, {
			props: { library: MARKETING_CONTENT, family: 'pestle-analysis', open: true },
			context: locale('de')
		});
		expect(await screen.findByRole('heading', { name: 'When to use' })).not.toBeNull();
		expect(view.container.querySelector('[lang]')?.getAttribute('lang')).toBe('en');
	});

	it('says when a family has no notes', async () => {
		render(FrameworkGuide, { library: MARKETING_CONTENT, family: 'none', open: true });
		expect(await screen.findByText('No notes for this method yet.')).not.toBeNull();
	});

	it('sits under every framework and can be turned off', async () => {
		const view = render(SwotAnalysis, {});
		expect(view.container.querySelector('.marketing-framework-guide')).not.toBeNull();
		cleanup();
		const bare = render(SwotAnalysis, { guide: false });
		expect(bare.container.querySelector('.marketing-framework-guide')).toBeNull();
	});
});
