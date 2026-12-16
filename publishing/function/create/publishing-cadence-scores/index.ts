import type { LayoutFrameworkScore } from '$stylist/layout/type/object/framework-score';
import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';
import type { PublishingPlacement } from '$stylist/publishing/type/object/placement';
import { countPublishingCadence } from '$stylist/publishing/function/count/publishing-cadence';

/**
 * ScaleLayout rows of channel regularity: planned releases on a scale up to the required ones,
 * with the published count in the hint; a channel without a frequency is scaled to its own count.
 */
export function createPublishingCadenceScores(
	mediaPlan: PublishingMediaPlan,
	placements: readonly PublishingPlacement[],
	t: (key: 'hint' | 'noFrequency', values?: Record<string, number>) => string
): LayoutFrameworkScore[] {
	return countPublishingCadence(mediaPlan, placements).map((cadence) => ({
		id: cadence.channel,
		label:
			mediaPlan.channels.find((channel) => channel.id === cadence.channel)?.title ??
			cadence.channel,
		value: cadence.planned,
		max: Math.max(cadence.required, cadence.planned, 1),
		hint: cadence.required
			? t('hint', { published: cadence.published, required: cadence.required })
			: t('noFrequency')
	}));
}
