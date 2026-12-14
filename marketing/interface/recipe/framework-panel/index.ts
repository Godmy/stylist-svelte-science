import type { Snippet } from 'svelte';

/** Section of one marketing framework: heading, note and the framework layout. */
export interface RecipeFrameworkPanel {
	title: string;
	description?: string;
	children: Snippet;
	class?: string;
}
