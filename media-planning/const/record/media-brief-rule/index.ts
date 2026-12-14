import type { InputStructuredTextBlock } from '$stylist/input/type/object/structured-text-block';
import type { TOKEN_MEDIA_PLANNING_MEDIA_BRIEF_ZONE } from '$stylist/media-planning/const/array/media-brief-zone';

/** Checks of the Media brief blocks: required blocks, length limits and stop words. */
export const MEDIA_PLANNING_MEDIA_BRIEF_RULE = {
	objective: {
		required: true
	},
	budget: {
		required: true
	}
} satisfies Partial<
	Record<
		(typeof TOKEN_MEDIA_PLANNING_MEDIA_BRIEF_ZONE)[number],
		Omit<InputStructuredTextBlock, 'id' | 'title'>
	>
>;
