import type { TokenPublishingQuestion } from '$stylist/publishing/type/alias/question';
import type { TokenPublishingStatus } from '$stylist/publishing/type/alias/status';

/** A content plan item resolved for display: titles instead of ids, labels instead of tokens. */
export type PublishingPlanRow = {
	id: string;
	title: string;
	/** Goal title: why. */
	why: string;
	/** Audience title: for whom. */
	whom: string;
	topic: string;
	rubric: string;
	format: string;
	type: string;
	/** Channel titles: where. */
	where: string[];
	/** Goal metric: how it is measured. */
	measure: string;
	due?: string;
	owner: string;
	status: TokenPublishingStatus;
	/** Unanswered questions; empty when the item is complete. */
	problems: TokenPublishingQuestion[];
};
