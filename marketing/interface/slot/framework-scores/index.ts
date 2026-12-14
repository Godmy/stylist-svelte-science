/** Content of a rated framework (audit, scorecard) whose criteria are `TZone`. */
export interface SlotFrameworkScores<TZone extends string> {
	/** Score by criterion. */
	scores?: Partial<Record<TZone, number>>;
	/** What is rated, shown under the heading instead of the framework note. */
	subject?: string;
	title?: string;
	description?: string;
	class?: string;
}
