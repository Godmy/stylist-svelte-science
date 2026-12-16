import type { TokenPublishingFormat } from '$stylist/publishing/type/alias/format';
import type { TokenPublishingType } from '$stylist/publishing/type/alias/type';
import type { TokenPublishingStatus } from '$stylist/publishing/type/alias/status';

/**
 * An item of a content plan: one future publication with its five answers — goal (why), audience
 * (for whom), topic, channels (where) and, through the goal metric, how it is measured.
 */
export type PublishingPlanItem = {
	id: string;
	title: string;
	/** Goal id of the media plan. */
	goal?: string;
	/** Audience id of the media plan. */
	audience?: string;
	/** Topic id of the content plan or a typical topic. */
	topic?: string;
	/** Rubric id. */
	rubric?: string;
	format?: TokenPublishingFormat;
	type?: TokenPublishingType;
	/** Channel ids of the media plan. */
	channels?: string[];
	/** ISO date `YYYY-MM-DD`. */
	due?: string;
	owner?: string;
	status: TokenPublishingStatus;
};
