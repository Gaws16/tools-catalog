import { Locale, Translations } from "@/lib/types";
import { translations } from "./translations";
import { defaultLocale } from "./config";

export function getTranslation(
  key: string,
  locale: Locale = defaultLocale
): string {
  const translation = translations[key as keyof Translations];
  if (!translation) {
    console.warn(`Translation missing for key: ${key}`);
    return key;
  }
  return translation[locale] || translation[defaultLocale] || key;
}

export function t(key: string, locale: Locale = defaultLocale): string {
  return getTranslation(key, locale);
}

// Helper to get all translations for a locale
export function getTranslations(locale: Locale) {
  return (key: string) => t(key, locale);
}

