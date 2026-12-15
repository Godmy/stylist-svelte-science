import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { FrameworkContentLibrary } from '$stylist/marketing/type/struct/framework-content-library';

/**
 * Reference and practice notes of one component, read from its domain's content files in the
 * current locale. `labels` names the keys of example values (zone ids) in that locale.
 */
export interface RecipeFrameworkGuide extends ComputeIntersectAll<
	[
		{
			library: FrameworkContentLibrary;
			family: string;
			labels?: Readonly<Record<string, string>>;
			open?: boolean;
			class?: string;
		}
	]
> {}
