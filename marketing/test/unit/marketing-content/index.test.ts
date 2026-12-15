import { describe, expect, it } from 'vitest';
import { MARKETING_CONTENT } from '$stylist/marketing/const/record/marketing-content';
import { checkFrameworkContent } from '$stylist/marketing/function/check/framework-content';
import { createFrameworkContentIndex } from '$stylist/marketing/function/create/framework-content-index';
import { transformFrameworkContentMarkdown } from '$stylist/marketing/function/transform/framework-content-markdown';
import type { FrameworkContentDocument } from '$stylist/marketing/type/object/framework-content-document';

const components = import.meta.glob('../../../component/organism/*/index.svelte');
const zoneArrays = import.meta.glob('../../../const/array/*-zone/index.ts', { eager: true });
const EXCLUDED: readonly string[] = ['framework-guide'];
const ZONE_ARRAY: Record<string, string> = {
	'ansoff-matrix': 'ansoff-zone',
	'bcg-matrix': 'bcg-zone',
	'business-model-canvas': 'business-model-zone',
	'lean-canvas': 'lean-canvas-zone',
	'marketing-mix-4p': 'marketing-mix-4p-zone',
	'marketing-mix-7p': 'marketing-mix-7p-zone',
	'pestle-analysis': 'pestle-zone',
	'porter-five-forces': 'porter-zone',
	'stp-segmentation': 'stp-zone',
	'swot-analysis': 'swot-zone',
	'value-proposition-canvas': 'value-proposition-zone'
};
const families = Object.keys(components)
	.map((path) => path.split('/').at(-2)!)
	.filter((family) => !EXCLUDED.includes(family));
const tokens = Object.fromEntries(
	Object.entries(zoneArrays).map(([path, module]) => [
		path.split('/').at(-2)!,
		Object.values(module as Record<string, readonly string[]>)[0]!
	])
);
const zones = Object.fromEntries(
	families
		.map((family) => [family, tokens[ZONE_ARRAY[family] ?? `${family}-zone`]] as const)
		.filter((entry): entry is readonly [string, readonly string[]] => entry[1] !== undefined)
);

describe('marketing content', () => {
	it('has facts and en/ru text for every component, in the expected shape', async () => {
		const documents: Record<string, Record<string, FrameworkContentDocument>> = {};
		for (const [family, loaders] of Object.entries(MARKETING_CONTENT.text))
			for (const [locale, load] of Object.entries(loaders))
				(documents[family] ??= {})[locale] = transformFrameworkContentMarkdown(await load());
		expect(
			checkFrameworkContent({ library: MARKETING_CONTENT, documents, families, zones })
		).toEqual([]);
	});

	it('indexes every component with its locales', () => {
		const index = createFrameworkContentIndex(MARKETING_CONTENT, '2026-12-15');
		expect(index.map((entry) => entry.family)).toEqual([...families].sort());
		for (const entry of index) expect(entry.locales).toEqual(['en', 'ru']);
	});
});
