import type { PublishingIdea } from '$stylist/publishing/type/object/idea';
import type { TokenPublishingPriority } from '$stylist/publishing/type/alias/priority';

const RANK: Record<TokenPublishingPriority, number> = { high: 0, medium: 1, low: 2 };

/**
 * The topic queue: ideas not yet turned into a content plan item, highest priority first
 * (`medium` when omitted), older ideas first within a priority.
 */
export function createPublishingQueue(ideas: readonly PublishingIdea[]): PublishingIdea[] {
	return ideas
		.filter((idea) => !idea.item)
		.sort(
			(a, b) =>
				RANK[a.priority ?? 'medium'] - RANK[b.priority ?? 'medium'] ||
				a.added.localeCompare(b.added)
		);
}
