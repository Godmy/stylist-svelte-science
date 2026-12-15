import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { ContentManagementContentTaxonomyItem } from '$stylist/content-management/type/object/content-taxonomy-item';

/** Content taxonomy on CardsLayout: Categories with their scope and tags. */
export interface RecipeContentTaxonomy extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			categories: ContentManagementContentTaxonomyItem[];
			/** Columns at the widest breakpoint; 2 by default. */
			columns?: number;
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
