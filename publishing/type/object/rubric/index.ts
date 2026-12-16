import type { TokenPublishingFormat } from '$stylist/publishing/type/alias/format';

/** A rubric: a recurring heading inside a topic with its usual formats. */
export type PublishingRubric = {
	id: string;
	title: string;
	/** Topic id. */
	topic: string;
	formats?: TokenPublishingFormat[];
};
