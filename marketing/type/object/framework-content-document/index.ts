import type { FrameworkContentSection } from '$stylist/marketing/type/object/framework-content-section';

/** Parsed text of one content file: `# title`, the paragraphs under it and its sections. */
export type FrameworkContentDocument = {
	readonly title: string;
	readonly summary: readonly string[];
	readonly sections: readonly FrameworkContentSection[];
};
