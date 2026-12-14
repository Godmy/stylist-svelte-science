import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/svelte';
import type { Component } from 'svelte';
import type { ContractStory } from '$stylist/html/interface/contract/story';
import StoryCanvas from '$stylist/domain/component/molecule/story-canvas/index.svelte';

afterEach(cleanup);

describe('analytics story contracts', () => {
	const stories = import.meta.glob<ContractStory>('../../../component/**/index.story.ts', {
		eager: true,
		import: 'default'
	});
	const renders = import.meta.glob<Component>('../../../component/**/index.story.svelte', {
		eager: true,
		import: 'default'
	});
	it('covers every framework of the domain', () => expect(Object.keys(stories)).toHaveLength(5));
	it.each(Object.entries(stories))('%s mounts every preset', async (path, story) => {
		const custom = renders[path.replace(/\.ts$/, '.svelte')] ?? null;
		const view = render(StoryCanvas, { story, render: custom });
		for (const preset of [{}, ...Object.values(story.presets ?? {})]) {
			await view.rerender({ story, args: { ...story.args, ...preset }, render: custom });
			expect(
				view.container.querySelector('.marketing-framework-panel, .analytics-metric-calculator')
			).not.toBeNull();
		}
	});
});
