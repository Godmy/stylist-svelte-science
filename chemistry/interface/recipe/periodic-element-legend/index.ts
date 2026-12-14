import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
export interface RecipePeriodicElementLegend extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	categories: readonly string[];
	selectedCategory?: string;
	onCategorySelect?: (category: string) => void;
}
