import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
import type { PeriodicElementLightInteraction } from '$stylist/chemistry/type/object/periodic-element-light-interaction';
export interface RecipePeriodicElementLightInteraction extends ComputeIntersectAll<
	[HTMLAttributes<HTMLElement>]
> {
	interaction: PeriodicElementLightInteraction;
}
