/** Regularity of one channel for a period: releases the plan requires, planned and published. */
export type PublishingCadence = {
	/** Channel id. */
	channel: string;
	required: number;
	planned: number;
	published: number;
};
