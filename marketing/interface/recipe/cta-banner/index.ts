import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { HTMLAttributes } from 'svelte/elements';
import type { SlotThemeBorder } from '$stylist/theme/interface/slot/theme-border';
import type { SlotTypography } from '$stylist/typography/interface/slot/typography';
import type { TokenBackground } from '$stylist/layout/type/alias/background';

export interface RecipeCtaBanner extends ComputeIntersectAll<
	[HTMLAttributes<HTMLElement>, SlotThemeBorder, SlotTypography]
> {
	title: string;
	description?: string;
	buttons: {
		label: string;
		variant: 'primary' | 'secondary' | 'outline';
		onClick: () => void;
	}[];
	backgroundVariant?: TokenBackground;
	backgroundImage?: string;
	class?: string;
}
