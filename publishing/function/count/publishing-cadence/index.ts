import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';
import type { PublishingPlacement } from '$stylist/publishing/type/object/placement';
import type { PublishingCadence } from '$stylist/publishing/type/object/cadence';
import type { TokenPublishingPeriod } from '$stylist/publishing/type/alias/period';

const DAYS: Record<TokenPublishingPeriod, number> = { day: 1, week: 7, month: 365.25 / 12 };
const DAY = 86_400_000;

/**
 * Regularity of every channel of a media plan over its period: `required` releases from the
 * channel frequency over the period length (rounded; 0 without a frequency), `planned` placements dated inside the
 * period that are not cancelled (by `published`, else `scheduled`), `published` those released.
 */
export function countPublishingCadence(
	mediaPlan: PublishingMediaPlan,
	placements: readonly PublishingPlacement[]
): PublishingCadence[] {
	const days = (Date.parse(mediaPlan.end) - Date.parse(mediaPlan.start)) / DAY + 1;
	const inside = placements.filter((placement) => {
		const date = placement.published ?? placement.scheduled;
		return (
			placement.status !== 'cancelled' &&
			date !== undefined &&
			date >= mediaPlan.start &&
			date <= mediaPlan.end
		);
	});
	return mediaPlan.channels.map((channel) => {
		const own = inside.filter((placement) => placement.channel === channel.id);
		const frequency = channel.frequency;
		return {
			channel: channel.id,
			required: frequency ? Math.round((frequency.count * days) / DAYS[frequency.per]) : 0,
			planned: own.length,
			published: own.filter((placement) => placement.status === 'published').length
		};
	});
}
