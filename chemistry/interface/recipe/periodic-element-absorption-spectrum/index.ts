import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
export interface RecipePeriodicElementAbsorptionSpectrum extends ComputeIntersectAll<
	[HTMLAttributes<HTMLElement>]
> {
	element?: {
		atomicNumber: number;
		symbol: string;
		name: string;
		atomicMass: string;
		category: string;
		group: number;
		period: number;
		state: 'solid' | 'liquid' | 'gas' | 'unknown';
	};
	minWavelength?: number;
	maxWavelength?: number;
}
