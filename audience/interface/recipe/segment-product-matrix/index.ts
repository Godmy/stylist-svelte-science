import type { Snippet } from 'svelte';
import type { ComputeIntersectAll } from '$stylist/theme/type/compute/intersect-all';
import type { SlotFrameworkGuide } from '$stylist/marketing/interface/slot/framework-guide';
import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { AudienceAxisItem } from '$stylist/audience/type/object/audience-axis-item';
import type { AudienceSegmentProductCell } from '$stylist/audience/type/object/segment-product-cell';

/** Segment × product matrix on MatrixLayout: which product serves which segment, with growth bets and gaps. */
export interface RecipeSegmentProductMatrix extends ComputeIntersectAll<
	[
		SlotFrameworkGuide,
		{
			/** Rows: customer segments. */
			segments: AudienceAxisItem[];
			/** Columns: products or offers. */
			products: AudienceAxisItem[];
			/** Cells by segment id, then product id; a missing cell is `none`. */
			cells?: Partial<Record<string, Partial<Record<string, AudienceSegmentProductCell>>>>;
			title?: string;
			description?: string;
			/** Custom cell rendering; FrameworkBlock when omitted. */
			block?: Snippet<[LayoutFrameworkBlock, number]>;
			class?: string;
		}
	]
> {}
