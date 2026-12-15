import { describe, expect, it } from 'vitest';
import { transformFrameworkContentMarkdown } from '$stylist/marketing/function/transform/framework-content-markdown';
import { resolveFrameworkContentLocale } from '$stylist/marketing/function/resolve/framework-content-locale';
import { resolveFrameworkContentStatus } from '$stylist/marketing/function/resolve/framework-content-status';
import { createFrameworkContentLibrary } from '$stylist/marketing/function/create/framework-content-library';
import { createFrameworkContentIndex } from '$stylist/marketing/function/create/framework-content-index';
import { createFrameworkLabelRecord } from '$stylist/marketing/function/create/framework-label-record';
import { loadFrameworkContent } from '$stylist/marketing/function/async/framework-content';
import { checkFrameworkContent } from '$stylist/marketing/function/check/framework-content';
import type { FrameworkContentMeta } from '$stylist/marketing/type/object/framework-content-meta';

const SOURCE = `# SWOT analysis

A snapshot of a company.
Second line of the same paragraph.

## When to use {#use}

- Before a plan.

## Шаги {#steps}

1. Fix the subject.
2. Cross the zones.

## Example {#example}

A coffee chain.

- strengths: Loyal regulars.
- [ ] Not a value, a checklist item.

## Notes

Free text of a custom section.
`;

const META: FrameworkContentMeta = {
	id: 'demo/component/organism/swot',
	kind: ['reference', 'practice'],
	status: 'draft',
	version: 1,
	updated: '2026-12-15',
	reviewAfter: '2027-12-15',
	level: 'basic',
	tags: [],
	sources: [{ title: 'Book' }],
	related: []
};

describe('framework content markdown', () => {
	it('parses title, summary, sections by id, lists and example values', () => {
		const document = transformFrameworkContentMarkdown(SOURCE);
		expect(document.title).toBe('SWOT analysis');
		expect(document.summary).toEqual([
			'A snapshot of a company. Second line of the same paragraph.'
		]);
		const [use, steps, example, notes] = document.sections;
		expect(use).toMatchObject({ id: 'use', kind: 'reference', items: ['Before a plan.'] });
		expect(steps).toMatchObject({ id: 'steps', title: 'Шаги', kind: 'practice', ordered: true });
		expect(steps!.items).toEqual(['Fix the subject.', 'Cross the zones.']);
		expect(example!.text).toEqual(['A coffee chain.']);
		expect(example!.values).toEqual({ strengths: 'Loyal regulars.' });
		expect(example!.items).toEqual(['Not a value, a checklist item.']);
		expect(notes).toMatchObject({ id: 'notes', text: ['Free text of a custom section.'] });
		expect(notes!.kind).toBeUndefined();
	});

	it('chooses the locale: exact, language, fallback, en, any', () => {
		expect(resolveFrameworkContentLocale(['en', 'ru'], 'ru-RU')).toBe('ru');
		expect(resolveFrameworkContentLocale(['en', 'ka'], 'de', 'ka')).toBe('ka');
		expect(resolveFrameworkContentLocale(['en', 'ru'], 'de')).toBe('en');
		expect(resolveFrameworkContentLocale(['ru'], 'de')).toBe('ru');
		expect(resolveFrameworkContentLocale([], 'de')).toBeUndefined();
	});

	it('marks content past its review date as outdated', () => {
		expect(resolveFrameworkContentStatus(META, '2027-01-01')).toBe('draft');
		expect(resolveFrameworkContentStatus(META, '2028-01-01')).toBe('outdated');
	});

	it('builds a library from file paths, loads with fallback and indexes it', async () => {
		const library = createFrameworkContentLibrary(
			'demo',
			{ '../../../data/json/swot-content/index.json': META },
			{
				'../../../data/md/swot-content-en/index.md': async () => SOURCE,
				'../../../data/md/swot-content-ru/index.md': async () => '# SWOT-анализ\n\nСнимок.\n'
			}
		);
		expect(Object.keys(library.text.swot!)).toEqual(['en', 'ru']);
		const regional = createFrameworkContentLibrary(
			'demo',
			{},
			{
				'/data/md/content-model-content-pt-br/index.md': async () => '',
				'/data/md/content-model-content/index.md': async () => ''
			}
		);
		expect(regional.text).toEqual({ 'content-model': { 'pt-BR': expect.any(Function) } });
		const ru = await loadFrameworkContent({ library, family: 'swot', locale: 'ru-RU' });
		expect(ru).toMatchObject({ title: 'SWOT-анализ', locale: 'ru', locales: ['en', 'ru'] });
		const de = await loadFrameworkContent({ library, family: 'swot', locale: 'de' });
		expect(de?.locale).toBe('en');
		expect(await loadFrameworkContent({ library, family: 'none', locale: 'en' })).toBeUndefined();
		expect(createFrameworkContentIndex(library, '2028-01-01')).toEqual([
			{ family: 'swot', meta: META, status: 'outdated', locales: ['en', 'ru'] }
		]);
	});

	it('reports missing files, sections, zones and stray content', () => {
		const library = createFrameworkContentLibrary(
			'demo',
			{ '/data/json/swot-content/index.json': META, '/data/json/stray-content/index.json': META },
			{}
		);
		const documents = { swot: { en: transformFrameworkContentMarkdown(SOURCE) } };
		const problems = checkFrameworkContent({
			library,
			documents,
			families: ['swot', 'missing'],
			zones: { swot: ['weaknesses'] }
		});
		expect(problems).toEqual([
			'demo/swot/en: no {#limits} section',
			'demo/swot/en: strengths is not a zone',
			'demo/swot: no data/md/swot-content-ru/index.md',
			'demo/missing: no data/json/missing-content/index.json',
			'demo/stray: content without a component'
		]);
	});

	it('labels zones for the example values', () => {
		expect(createFrameworkLabelRecord(['a', 'b'] as const, (key) => key.toUpperCase())).toEqual({
			a: 'A',
			b: 'B'
		});
	});
});
