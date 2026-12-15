import type { TokenFrameworkContentKind } from '$stylist/marketing/type/alias/framework-content-kind';

/**
 * One `## Title {#id}` section of a content file: its paragraphs, its list items (`ordered` for
 * `1.` lists) and `- key: text` pairs, which fill the zones of a framework in an example.
 */
export type FrameworkContentSection = {
	readonly id: string;
	readonly title: string;
	readonly kind?: TokenFrameworkContentKind;
	readonly text: readonly string[];
	readonly items: readonly string[];
	readonly ordered: boolean;
	readonly values: Readonly<Record<string, string>>;
};
