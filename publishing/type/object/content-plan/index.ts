import type { PublishingTopic } from '$stylist/publishing/type/object/topic';
import type { PublishingRubric } from '$stylist/publishing/type/object/rubric';
import type { PublishingPlanItem } from '$stylist/publishing/type/object/plan-item';

/** Second level of the publishing chain: topics, rubrics and the planned publications with dates and owners. */
export type PublishingContentPlan = {
	id: string;
	/** Media plan id. */
	mediaPlan: string;
	topics: PublishingTopic[];
	rubrics: PublishingRubric[];
	items: PublishingPlanItem[];
};
