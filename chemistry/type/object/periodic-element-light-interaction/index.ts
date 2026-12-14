import type { LocalizedText } from '$stylist/localization/type/object/localized-text';

/** Light behaviour of an element; texts are plain English or LocalizedText, shown with pickLocalized. */
export type PeriodicElementLightInteraction = {
	spectralSignature: LocalizedText | string;
	absorptionBehavior: LocalizedText | string;
	activationBehavior: LocalizedText | string;
	photoresponse: LocalizedText | string;
	diagnosticLines: readonly (LocalizedText | string)[];
	applications: readonly (LocalizedText | string)[];
};
