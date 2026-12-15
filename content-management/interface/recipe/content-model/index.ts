import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { ContentManagementContentModelItem } from '$stylist/content-management/type/object/content-model-item';

/** Content model on CardsLayout: Content types with their purpose, fields and relations. */
export interface RecipeContentModel extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			types: ContentManagementContentModelItem[];
			/** Columns at the widest breakpoint; 2 by default. */
			columns?: number;
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
