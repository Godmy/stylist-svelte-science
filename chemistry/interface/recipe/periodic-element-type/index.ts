import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
export interface RecipePeriodicElementType extends ComputeIntersectAll<
	[HTMLAttributes<HTMLButtonElement>]
> {
	category: string;
	selected?: boolean;
	accent?: string;
	onSelect?: (category: string) => void;
}
