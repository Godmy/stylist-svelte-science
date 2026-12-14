import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
export interface RecipeAbsorptionSpectrumBand extends ComputeIntersectAll<
	[HTMLAttributes<HTMLDivElement>]
> {
	lines: readonly {
		wavelength: number;
		intensity: number;
		label: string;
	}[];
	minWavelength?: number;
	maxWavelength?: number;
}
