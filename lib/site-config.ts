import { routing } from "@/i18n/routing";

export const SITE_URL = "https://firehornleague.com";
export const SITE_NAME = "Fire Horn League";

export function absoluteUrl(locale: string, path = "") {
  return `${SITE_URL}/${locale}${path}`;
}

const OG_LOCALES: Record<string, string> = { ru: "ru_RU", en: "en_US" };

// Every page builds its own complete openGraph object via this helper —
// Next.js replaces (not merges) a parent's `openGraph` when a page sets its
// own, so each one must be self-contained rather than relying on inherited
// defaults for siteName/type/url.
export function pageOpenGraph(locale: string, path = "", images?: string[]) {
  return {
    siteName: SITE_NAME,
    type: "website" as const,
    locale: OG_LOCALES[locale],
    url: absoluteUrl(locale, path),
    ...(images?.length ? { images } : {}),
  };
}

// hreflang map (all locales + x-default) for a given locale-agnostic path,
// e.g. "" for home, "/about", "/tournaments/slug".
export function localeAlternates(path = "") {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    languages[locale] = absoluteUrl(locale, path);
  }
  languages["x-default"] = absoluteUrl(routing.defaultLocale, path);
  return languages;
}
