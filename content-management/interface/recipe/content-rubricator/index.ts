import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { ContentManagementContentRubricatorItem } from '$stylist/content-management/type/object/content-rubricator-item';

/** Content rubricator on CardsLayout: Rubrics with their goal, formats and frequency. */
export interface RecipeContentRubricator extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			rubrics: ContentManagementContentRubricatorItem[];
			/** Columns at the widest breakpoint; 2 by default. */
			columns?: number;
			title?: string;
			description?: string;
			class?: string;
		}
	]
> {}
