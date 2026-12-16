import type { TokenPublishingMediaKind } from '$stylist/publishing/type/alias/media-kind';

/** A photo, video, audio or file of a publication. */
export type PublishingMedia = {
	kind: TokenPublishingMediaKind;
	url: string;
	caption?: string;
	credit?: string;
};
