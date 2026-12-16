import type { TokenPublishingStatus } from '$stylist/publishing/type/alias/status';
import type { PublishingMedia } from '$stylist/publishing/type/object/media';
import type { PublishingSource } from '$stylist/publishing/type/object/source';

/** Third level of the publishing chain: the material itself — text, media and sources. */
export type PublishingPublication = {
	id: string;
	/** Plan item id. */
	item?: string;
	title: string;
	summary?: string;
	/** Plain text; paragraphs are separated by a blank line. */
	body?: string;
	media?: PublishingMedia[];
	sources?: PublishingSource[];
	status: TokenPublishingStatus;
};
