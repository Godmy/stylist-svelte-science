import type { TokenPublishingPriority } from '$stylist/publishing/type/alias/priority';

/** An idea in the topic queue; `item` is set once it becomes a content plan item. */
export type PublishingIdea = {
	id: string;
	title: string;
	/** Topic id. */
	topic?: string;
	note?: string;
	/** `medium` when omitted. */
	priority?: TokenPublishingPriority;
	/** ISO date `YYYY-MM-DD` when the idea was added. */
	added: string;
	/** Plan item id the idea turned into. */
	item?: string;
};
