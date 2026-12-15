import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { LayoutFrameworkTone } from '$stylist/layout/type/alias/framework-tone';
import type { AudienceAxisItem } from '$stylist/audience/type/object/audience-axis-item';
import type { AudienceSegmentProductCell } from '$stylist/audience/type/object/segment-product-cell';
import type { TokenAudienceSegmentProductFit } from '$stylist/audience/type/alias/segment-product-fit';

const TONE: Record<TokenAudienceSegmentProductFit, LayoutFrameworkTone> = {
	core: 'positive',
	growth: 'accent',
	none: 'neutral'
};

/**
 * MatrixLayout blocks of Segment × product matrix, row by row: one block per segment and product,
 * titled by its fit, toned by it (core positive, growth accent) and carrying the cell notes and metric.
 */
export function createAudienceSegmentProductBlocks(
	segments: readonly AudienceAxisItem[],
	products: readonly AudienceAxisItem[],
	cells: Partial<Record<string, Partial<Record<string, AudienceSegmentProductCell>>>> | undefined,
	t: (key: TokenAudienceSegmentProductFit) => string
): LayoutFrameworkBlock[] {
	return segments.flatMap((segment) =>
		products.map((product) => {
			const cell = cells?.[segment.id]?.[product.id] ?? {};
			const fit = cell.fit ?? 'none';
			return {
				id: `${segment.id}:${product.id}`,
				title: t(fit),
				items: cell.items ?? [],
				value: cell.value,
				tone: TONE[fit]
			};
		})
	);
}
