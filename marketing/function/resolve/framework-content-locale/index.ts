import type { LocaleCode } from '$stylist/localization/type/alias/locale-code';

/**
 * Locale of the file to show: the requested `locale`, then its language (`ru-RU` → `ru`),
 * then `fallback`, then `en`, then any locale on disk; `undefined` when there is none.
 */
export function resolveFrameworkContentLocale(
	available: readonly LocaleCode[],
	locale: LocaleCode,
	fallback: LocaleCode = 'en'
): LocaleCode | undefined {
	const candidates = [locale, locale.split('-')[0]!, fallback, 'en'];
	return candidates.find((candidate) => available.includes(candidate)) ?? available[0];
}
