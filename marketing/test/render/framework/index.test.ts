import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/svelte';
import type { Component } from 'svelte';
import type { ContractStory } from '$stylist/html/interface/contract/story';
import StoryCanvas from '$stylist/domain/component/molecule/story-canvas/index.svelte';
import SwotAnalysis from '$stylist/marketing/component/organism/swot-analysis/index.svelte';
import BcgMatrix from '$stylist/marketing/component/organism/bcg-matrix/index.svelte';
import PorterFiveForces from '$stylist/marketing/component/organism/porter-five-forces/index.svelte';
import BusinessModelCanvas from '$stylist/marketing/component/organism/business-model-canvas/index.svelte';
import JobsToBeDone from '$stylist/marketing/component/organism/jobs-to-be-done/index.svelte';
import { ManagerLocaleContext } from '$stylist/localization/class/manager/locale-context';
import { LOCALIZATION_LOCALE_CONTEXT } from '$stylist/localization/const/value/locale-context';

afterEach(cleanup);

const ru = () =>
	new Map([[LOCALIZATION_LOCALE_CONTEXT, { ...ManagerLocaleContext.DEFAULT, locale: 'ru' }]]);

describe('marketing frameworks', () => {
	it('renders SWOT as a labelled 2×2 matrix with tones', () => {
		const view = render(SwotAnalysis, { entries: { strengths: ['Loyal community'] } });
		const region = screen.getByRole('region', { name: 'SWOT analysis' });
		expect(region.textContent).toContain('Loyal community');
		expect(region.textContent).toContain('Internal');
		expect(view.container.querySelector('[data-block="threats"]')?.getAttribute('data-tone')).toBe(
			'negative'
		);
		expect(view.container.querySelectorAll('.layout-matrix__cell')).toHaveLength(4);
	});

	it('places BCG products into quadrants', () => {
		const view = render(BcgMatrix, {
			products: [
				{ name: 'Matcha', share: 1.2, growth: 18 },
				{ name: 'Box', share: 0.3, growth: 2 }
			]
		});
		expect(view.container.querySelector('[data-block="star"]')?.textContent).toContain('Matcha');
		expect(view.container.querySelector('[data-block="dog"]')?.textContent).toContain('Box');
	});

	it('puts rivalry in the centre of Porter forces and rates the forces', () => {
		const view = render(PorterFiveForces, { intensity: { rivalry: 4, buyers: 2 } });
		expect(
			view.container.querySelector('.layout-radial__center [data-block="rivalry"]')
		).not.toBeNull();
		expect(view.container.querySelectorAll('.layout-radial__item')).toHaveLength(4);
		expect(view.container.querySelectorAll('meter')).toHaveLength(3);
		expect(view.container.textContent).toContain('3 / 5');
	});

	it('translates canvases and cards for the locale', () => {
		render(BusinessModelCanvas, { props: {}, context: ru() });
		expect(screen.getByRole('region', { name: 'Бизнес-модель Остервальдера' })).not.toBeNull();
		expect(document.body.textContent).toContain('Ключевые партнёры');
		cleanup();
		render(JobsToBeDone, {
			props: { jobs: [{ id: 'j', situation: 's', motivation: 'm', outcome: 'o', kind: 'social' }] },
			context: ru()
		});
		expect(document.body.textContent).toContain('Работа 1');
		expect(document.body.textContent).toContain('Социальная работа');
	});
});

describe('marketing story contracts', () => {
	const stories = import.meta.glob<ContractStory>('../../../component/**/index.story.ts', {
		eager: true,
		import: 'default'
	});
	const renders = import.meta.glob<Component>('../../../component/**/index.story.svelte', {
		eager: true,
		import: 'default'
	});
	const frameworks = Object.entries(stories).filter(
		([path]) =>
			path.includes('/organism/') &&
			!/abtest|test-results|traffic|user-behavior|framework-guide/.test(path)
	);
	it('covers the thirteen frameworks', () => expect(frameworks).toHaveLength(13));
	it.each(frameworks)('%s mounts every preset', async (path, story) => {
		const custom = renders[path.replace(/\.ts$/, '.svelte')] ?? null;
		const view = render(StoryCanvas, { story, render: custom });
		for (const preset of [{}, ...Object.values(story.presets ?? {})]) {
			const args = structuredClone({ ...story.args, ...preset });
			await view.rerender({ story, args, render: custom });
			expect(view.container.querySelector('.marketing-framework-panel')).not.toBeNull();
		}
	});
});
