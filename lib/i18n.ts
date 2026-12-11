export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

/** A bilingual string. Every user-facing content string must have both. */
export type L = { en: string; ar: string };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function dirOf(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "ar" : "en";
}

/** Pick the string for the active locale. */
export function t(text: L, locale: Locale): string {
  return text[locale];
}

/** Format a number with Western digits in both languages (scientific readability, matches the source docs). */
export function num(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "—";
  const abs = Math.abs(value);
  if (abs !== 0 && (abs < 1e-3 || abs >= 1e5)) return value.toExponential(Math.max(1, digits - 1));
  return value.toFixed(digits);
}

/** Build a locale-prefixed path. */
export function href(locale: Locale, path = ""): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}
