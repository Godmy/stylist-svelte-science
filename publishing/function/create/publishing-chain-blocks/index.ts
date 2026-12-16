import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { PublishingMediaPlan } from '$stylist/publishing/type/object/media-plan';
import type { PublishingContentPlan } from '$stylist/publishing/type/object/content-plan';
import type { PublishingPublication } from '$stylist/publishing/type/object/publication';
import type { PublishingPlacement } from '$stylist/publishing/type/object/placement';
import { TOKEN_PUBLISHING_CHAIN_ZONE } from '$stylist/publishing/const/array/publishing-chain-zone';
import { checkPublishingPlanItem } from '$stylist/publishing/function/check/publishing-plan-item';

type Zone = (typeof TOKEN_PUBLISHING_CHAIN_ZONE)[number];
type Count =
	| 'goals'
	| 'audiences'
	| 'channels'
	| 'topics'
	| 'items'
	| 'incomplete'
	| 'publications'
	| 'released'
	| 'placements';

/**
 * FlowLayout blocks of the publishing chain, one per stage, with counts as entries: goals,
 * audiences and channels of the media plan; topics, items and items without all five answers of
 * the content plan (the stage turns negative when there are such items); materials and published
 * ones; placements and the channels they cover.
 */
export function createPublishingChainBlocks(
	chain: {
		mediaPlan?: PublishingMediaPlan;
		contentPlan?: PublishingContentPlan;
		publications?: readonly PublishingPublication[];
		placements?: readonly PublishingPlacement[];
	},
	t: (key: Zone | `${Zone}Hint` | Count, values?: Record<string, number>) => string
): LayoutFrameworkBlock[] {
	const { mediaPlan, contentPlan, publications = [], placements = [] } = chain;
	const items = contentPlan?.items ?? [];
	const incomplete = items.filter((item) => checkPublishingPlanItem(item, mediaPlan).length).length;
	const entries: Record<Zone, string[]> = {
		mediaPlan: mediaPlan
			? [
					t('goals', { count: mediaPlan.goals.length }),
					t('audiences', { count: mediaPlan.audiences.length }),
					t('channels', { count: mediaPlan.channels.length })
				]
			: [],
		contentPlan: contentPlan
			? [
					t('topics', { count: contentPlan.topics.length }),
					t('items', { count: items.length }),
					...(incomplete ? [t('incomplete', { count: incomplete })] : [])
				]
			: [],
		publication: publications.length
			? [
					t('publications', { count: publications.length }),
					t('released', {
						count: publications.filter((publication) => publication.status === 'published').length
					})
				]
			: [],
		placement: placements.length
			? [
					t('placements', { count: placements.length }),
					t('channels', { count: new Set(placements.map((placement) => placement.channel)).size })
				]
			: []
	};
	return TOKEN_PUBLISHING_CHAIN_ZONE.map((zone) => ({
		id: zone,
		title: t(zone),
		hint: t(`${zone}Hint`),
		items: entries[zone],
		tone: zone === 'contentPlan' && incomplete ? 'negative' : undefined
	}));
}
