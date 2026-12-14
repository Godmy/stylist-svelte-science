import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
export interface RecipeSpectralAbsorptionLine extends ComputeIntersectAll<
	[HTMLAttributes<HTMLSpanElement>]
> {
	line: {
		wavelength: number;
		intensity: number;
		label: string;
	};
	minWavelength?: number;
	maxWavelength?: number;
}
