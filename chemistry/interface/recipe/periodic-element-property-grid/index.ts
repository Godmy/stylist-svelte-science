import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
export interface RecipePeriodicElementPropertyGrid extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	properties: readonly {
		label: string;
		value?: string | number;
	}[];
}
