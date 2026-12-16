import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';
import type { PublishingPlanItem } from '$stylist/publishing/type/object/plan-item';
import type { TokenPublishingQuestion } from '$stylist/publishing/type/alias/question';

/**
 * Questions a content plan item leaves unanswered: `why` without a goal of the media plan, `whom`
 * without its audience, `topic` without a topic, `where` without channels or with a channel the
 * media plan lacks, `measure` when the goal has no metric. An empty list means the item is ready
 * to be planned.
 */
export function checkPublishingPlanItem(
	item: PublishingPlanItem,
	mediaPlan: PublishingMediaPlan | undefined
): TokenPublishingQuestion[] {
	const goal = mediaPlan?.goals.find((entry) => entry.id === item.goal);
	const channels = new Set(mediaPlan?.channels.map((channel) => channel.id));
	const problems: TokenPublishingQuestion[] = [];
	if (!goal) problems.push('why');
	if (!mediaPlan?.audiences.some((audience) => audience.id === item.audience))
		problems.push('whom');
	if (!item.topic) problems.push('topic');
	if (!item.channels?.length || item.channels.some((channel) => !channels.has(channel)))
		problems.push('where');
	if (!goal?.metric) problems.push('measure');
	return problems;
}
