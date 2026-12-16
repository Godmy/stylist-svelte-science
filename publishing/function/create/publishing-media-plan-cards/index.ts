import type { LayoutFrameworkCard } from '$stylist/layout/type/object/framework-card';
import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';
import type { TokenPublishingChannelKind } from '$stylist/publishing/type/alias/channel-kind';
import type { TokenPublishingPeriod } from '$stylist/publishing/type/alias/period';
import { createPublishingKey } from '$stylist/publishing/function/create/publishing-key';
import { resolvePublishingTitle } from '$stylist/publishing/function/resolve/publishing-title';

type Key =
	| 'metricField'
	| 'targetField'
	| 'noteField'
	| 'kindField'
	| 'frequencyField'
	| 'metricsField'
	| 'audiencesField'
	| 'frequency'
	| `channel${Capitalize<TokenPublishingChannelKind>}`
	| `period${Capitalize<TokenPublishingPeriod>}`;

/** CardsLayout cards of a media plan in three groups: goals with metric and target, audiences with notes, channels with platform, frequency, metrics and audiences. */
export function createPublishingMediaPlanCards(
	mediaPlan: PublishingMediaPlan,
	t: (key: Key, values?: Record<string, string | number>) => string
): Record<'goals' | 'audiences' | 'channels', LayoutFrameworkCard[]> {
	return {
		goals: mediaPlan.goals.map((goal) => ({
			id: goal.id,
			title: goal.title,
			fields: [
				{ label: t('metricField'), value: goal.metric ?? '' },
				{ label: t('targetField'), value: goal.target === undefined ? '' : String(goal.target) }
			]
		})),
		audiences: mediaPlan.audiences.map((audience) => ({
			id: audience.id,
			title: audience.title,
			fields: [{ label: t('noteField'), value: audience.note ?? '' }]
		})),
		channels: mediaPlan.channels.map((channel) => ({
			id: channel.id,
			title: channel.title,
			fields: [
				{ label: t('kindField'), value: t(createPublishingKey('channel', channel.kind)) },
				{
					label: t('frequencyField'),
					value: channel.frequency
						? t('frequency', {
								count: channel.frequency.count,
								period: t(createPublishingKey('period', channel.frequency.per))
							})
						: ''
				},
				{ label: t('metricsField'), value: channel.metrics ?? [] },
				{
					label: t('audiencesField'),
					value: (channel.audiences ?? []).map((id) =>
						resolvePublishingTitle(id, mediaPlan.audiences)
					)
				}
			]
		}))
	};
}
