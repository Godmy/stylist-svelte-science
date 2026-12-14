import type { LayoutFrameworkCard } from '$stylist/layout/type/object/framework-card';

/**
 * CardsLayout cards of data items (rubrics, taxonomy categories, content types): the card title is
 * the item title, every field becomes a labelled field captioned by the `<field>Field` message;
 * arrays stay lists, missing values stay empty.
 */
export function createFrameworkCards<
	TItem extends { id: string; title: string },
	TField extends string
>(
	items: readonly TItem[],
	fields: readonly TField[],
	t: (key: `${NoInfer<TField>}Field`) => string
): LayoutFrameworkCard[] {
	return items.map((item) => ({
		id: item.id,
		title: item.title,
		fields: fields.map((field) => {
			const value: unknown = (item as Record<string, unknown>)[field];
			return {
				label: t(`${field}Field`),
				value: Array.isArray(value) ? value.map(String) : value === undefined ? '' : String(value)
			};
		})
	}));
}
