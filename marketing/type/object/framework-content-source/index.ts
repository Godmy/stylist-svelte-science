/** Published work the content relies on: book, article, standard or official page. */
export type FrameworkContentSource = {
	readonly title: string;
	readonly author?: string;
	readonly year?: number;
	readonly url?: string;
};
