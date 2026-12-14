import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
import type { TokenColorTone } from '$stylist/design-token/type/alias/color-tone';
export interface RecipePromoBanner extends ComputeIntersectAll<
	[Omit<HTMLAttributes<HTMLDivElement>, 'class'>]
> {
	title?: string;
	description?: string;
	cta?: string;
	image?: string;
	variant?: TokenColorTone;
	onCtaClick?: () => void;
	class?: string;
}
