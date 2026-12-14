import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
export interface RecipeChemicalProperty extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	chemicalProperty: {
		label: string;
		value?: string | number;
	};
}
