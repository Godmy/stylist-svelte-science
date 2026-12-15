import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { Snippet } from 'svelte';

/** Section of one marketing framework: heading, note and the framework layout. */
export interface RecipeFrameworkPanel extends ComputeIntersectAll<
	[
		{
			title: string;
			description?: string;
			children: Snippet;
			class?: string;
		}
	]
> {}
