import { Locale } from "@/lib/types";

export const locales: Locale[] = ["bg", "en"];
export const defaultLocale: Locale = "bg";

export const localeNames: Record<Locale, string> = {
  bg: "Български",
  en: "English",
};

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

