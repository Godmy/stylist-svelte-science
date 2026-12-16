/** Message key of a vocabulary value: `createPublishingKey('format', 'photoReport')` is `formatPhotoReport`. */
export function createPublishingKey<TGroup extends string, TValue extends string>(
	group: TGroup,
	value: TValue
): `${TGroup}${Capitalize<TValue>}` {
	return `${group}${value.charAt(0).toUpperCase()}${value.slice(1)}` as `${TGroup}${Capitalize<TValue>}`;
}
