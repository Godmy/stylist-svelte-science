/** An audience a media plan addresses; `avatar` may point to an audience domain avatar. */
export type PublishingAudience = {
	id: string;
	title: string;
	note?: string;
	avatar?: string;
};
