import type { LayoutFrameworkCard } from '$stylist/layout/type/object/framework-card';
import type { MarketingJobStory } from '$stylist/marketing/type/object/job-story';

/**
 * CardsLayout cards of job stories, numbered from 1; `label` gives the captions and the numbered
 * `job` title. Functional jobs are accented, emotional ones positive.
 */
export function createJobStoryCards(
	jobs: readonly MarketingJobStory[],
	label: (
		key: 'job' | 'situation' | 'motivation' | 'outcome' | 'functional' | 'emotional' | 'social',
		values?: Record<string, string | number>
	) => string
): LayoutFrameworkCard[] {
	return jobs.map((story, index) => ({
		id: story.id,
		title: label('job', { number: index + 1 }),
		subtitle: story.kind ? label(story.kind) : undefined,
		tone:
			story.kind === 'functional' ? 'accent' : story.kind === 'emotional' ? 'positive' : 'neutral',
		fields: [
			{ label: label('situation'), value: story.situation },
			{ label: label('motivation'), value: story.motivation },
			{ label: label('outcome'), value: story.outcome }
		]
	}));
}
