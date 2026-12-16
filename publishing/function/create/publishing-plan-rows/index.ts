import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';
import type { PublishingContentPlan } from '$stylist/publishing/type/object/content-plan';
import type { PublishingPlanRow } from '$stylist/publishing/type/object/plan-row';
import type { TokenPublishingFormat } from '$stylist/publishing/type/alias/format';
import type { TokenPublishingType } from '$stylist/publishing/type/alias/type';
import type { TokenPublishingTopic } from '$stylist/publishing/type/alias/topic';
import { TOKEN_PUBLISHING_TOPIC } from '$stylist/publishing/const/array/publishing-topic';
import { checkPublishingPlanItem } from '$stylist/publishing/function/check/publishing-plan-item';
import { createPublishingKey } from '$stylist/publishing/function/create/publishing-key';
import { resolvePublishingTitle } from '$stylist/publishing/function/resolve/publishing-title';

type Key =
	| `format${Capitalize<TokenPublishingFormat>}`
	| `type${Capitalize<TokenPublishingType>}`
	| `topic${Capitalize<TokenPublishingTopic>}`;

const isTypical = (id: string): id is TokenPublishingTopic =>
	(TOKEN_PUBLISHING_TOPIC as readonly string[]).includes(id);

/**
 * Rows of a content plan in date order (items without a date last): goal, audience, channel,
 * topic and rubric titles from the plans — a typical topic id falls back to its message — format
 * and type labels, the goal metric and the questions the item leaves unanswered.
 */
export function createPublishingPlanRows(
	contentPlan: PublishingContentPlan,
	mediaPlan: PublishingMediaPlan | undefined,
	t: (key: Key) => string
): PublishingPlanRow[] {
	return contentPlan.items
		.map((item) => ({
			id: item.id,
			title: item.title,
			why: resolvePublishingTitle(item.goal, mediaPlan?.goals),
			whom: resolvePublishingTitle(item.audience, mediaPlan?.audiences),
			topic: resolvePublishingTitle(item.topic, contentPlan.topics, (id) =>
				isTypical(id) ? t(createPublishingKey('topic', id)) : undefined
			),
			rubric: resolvePublishingTitle(item.rubric, contentPlan.rubrics),
			format: item.format ? t(createPublishingKey('format', item.format)) : '',
			type: item.type ? t(createPublishingKey('type', item.type)) : '',
			where: (item.channels ?? []).map((id) => resolvePublishingTitle(id, mediaPlan?.channels)),
			measure: mediaPlan?.goals.find((goal) => goal.id === item.goal)?.metric ?? '',
			due: item.due,
			owner: item.owner ?? '',
			status: item.status,
			problems: checkPublishingPlanItem(item, mediaPlan)
		}))
		.sort((a, b) => (a.due ?? '\uffff').localeCompare(b.due ?? '\uffff'));
}
