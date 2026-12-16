/** A goal of a media plan and the metric that shows it is reached. */
export type PublishingGoal = {
	id: string;
	title: string;
	/** What is measured, for example `subscribers` or `leads`. */
	metric?: string;
	/** Target value of the metric for the plan period. */
	target?: number;
};
