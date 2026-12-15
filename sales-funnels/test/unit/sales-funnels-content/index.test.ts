import { describe, expect, it } from 'vitest';
import { SALES_FUNNELS_CONTENT } from '$stylist/sales-funnels/const/record/sales-funnels-content';
import { checkFrameworkContent } from '$stylist/marketing/function/check/framework-content';
import { createFrameworkContentIndex } from '$stylist/marketing/function/create/framework-content-index';
import { transformFrameworkContentMarkdown } from '$stylist/marketing/function/transform/framework-content-markdown';
import type { FrameworkContentDocument } from '$stylist/marketing/type/object/framework-content-document';

const components = import.meta.glob('../../../component/organism/*/index.svelte');
const zoneArrays = import.meta.glob('../../../const/array/*-zone/index.ts', { eager: true });
const EXCLUDED: readonly string[] = [];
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
		.map((family) => [family, tokens[`${family}-zone`]] as const)
		.filter((entry): entry is readonly [string, readonly string[]] => entry[1] !== undefined)
);

describe('sales-funnels content', () => {
	it('has facts and en/ru text for every component, in the expected shape', async () => {
		const documents: Record<string, Record<string, FrameworkContentDocument>> = {};
		for (const [family, loaders] of Object.entries(SALES_FUNNELS_CONTENT.text))
			for (const [locale, load] of Object.entries(loaders))
				(documents[family] ??= {})[locale] = transformFrameworkContentMarkdown(await load());
		expect(
			checkFrameworkContent({ library: SALES_FUNNELS_CONTENT, documents, families, zones })
		).toEqual([]);
	});

	it('indexes every component with its locales', () => {
		const index = createFrameworkContentIndex(SALES_FUNNELS_CONTENT, '2026-12-15');
		expect(index.map((entry) => entry.family)).toEqual([...families].sort());
		for (const entry of index) expect(entry.locales).toEqual(['en', 'ru']);
	});
});
