/** Content of a text formula (AIDA, PAS, a brief) whose blocks are `TZone`. */
export interface SlotFrameworkText<TZone extends string> {
	/** Initial texts by block id (one of `TZone`). */
	values?: Partial<Record<TZone, string>> & Record<string, string>;
	/** Called with all texts after every edit. */
	onchange?: (values: Record<string, string>) => void;
	title?: string;
	description?: string;
	class?: string;
}
