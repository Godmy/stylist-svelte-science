import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { LayoutFrameworkScore } from '$stylist/layout/type/object/framework-score';

/** Competency map on ScaleLayout: Current level of each competency on a five-level scale. */
export interface RecipeCompetencyMap extends ComputeIntersectAll<
	[
		{
			items: LayoutFrameworkScore[];
			/** Top of the scale for items without their own max; 5 by default. */
			max?: number;
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
