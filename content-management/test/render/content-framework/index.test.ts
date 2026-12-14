import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import ContentWorkflow from '$stylist/content-management/component/organism/content-workflow/index.svelte';
import ContentModel from '$stylist/content-management/component/organism/content-model/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

describe('content frameworks', () => {
	it('puts pieces into localized production stages', () => {
		render(ContentWorkflow, {
			props: { items: [{ id: 'a', title: 'Гайд', start: '2027-03-01', lane: 'Редактура' }] },
			context: ru()
		});
		const text = document.body.textContent ?? '';
		for (const stage of ['Идея', 'Черновик', 'Редактура', 'Согласовано', 'Опубликовано']) {
			expect(text).toContain(stage);
		}
		expect(text).toContain('Гайд');
	});

	it('shows content types as cards with labelled fields', () => {
		const view = render(ContentModel, {
			types: [{ id: 'article', title: 'Article', fields: ['Title', 'Body'], relations: ['Author'] }]
		});
		expect(view.container.textContent).toContain('Purpose');
		expect(view.container.textContent).toContain('Body');
		expect(view.container.textContent).toContain('Author');
	});
});
