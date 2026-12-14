/** An item of Content model. */
export type ContentManagementContentModelItem = {
	id: string;
	title: string;
	purpose?: string;
	fields?: string[];
	relations?: string[];
};
