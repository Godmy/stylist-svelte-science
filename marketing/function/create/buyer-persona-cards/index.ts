import type { LayoutFrameworkCard } from '$stylist/layout/type/object/framework-card';
import type { MarketingBuyerPersona } from '$stylist/marketing/type/object/buyer-persona';

/** CardsLayout cards of buyer personas; `label` gives the caption of each field. */
export function createBuyerPersonaCards(
	personas: readonly MarketingBuyerPersona[],
	label: (key: 'demographics' | 'goals' | 'pains' | 'channels' | 'objections' | 'quote') => string
): LayoutFrameworkCard[] {
	return personas.map((persona) => ({
		id: persona.id,
		title: persona.name,
		subtitle: persona.role,
		tone: 'accent',
		fields: [
			{ label: label('demographics'), value: persona.demographics ?? '' },
			{ label: label('goals'), value: persona.goals ?? [] },
			{ label: label('pains'), value: persona.pains ?? [] },
			{ label: label('channels'), value: persona.channels ?? [] },
			{ label: label('objections'), value: persona.objections ?? [] },
			{ label: label('quote'), value: persona.quote ? `“${persona.quote}”` : '' }
		]
	}));
}
