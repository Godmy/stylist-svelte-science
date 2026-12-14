/** A job story: “When <situation>, I want to <motivation>, so I can <outcome>”. */
export type MarketingJobStory = {
	id: string;
	situation: string;
	motivation: string;
	outcome: string;
	kind?: 'functional' | 'emotional' | 'social';
};
