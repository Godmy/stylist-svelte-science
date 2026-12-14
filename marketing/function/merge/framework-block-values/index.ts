import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';

/** Blocks with their metric or badge (`value`) taken from `values` by block id; others stay as they are. */
export function mergeFrameworkBlockValues(
	blocks: readonly LayoutFrameworkBlock[],
	values: Partial<Record<string, string>> | undefined
): LayoutFrameworkBlock[] {
	return blocks.map((block) =>
		values?.[block.id] === undefined ? block : { ...block, value: values[block.id] }
	);
}
