import type { MetadataRoute } from "next";
import { absoluteUrl, localeAlternates } from "@/lib/site-config";
import { routing } from "@/i18n/routing";
import { getAllTournaments } from "@/features/tournaments/queries";

const STATIC_PATHS = ["", "/about", "/players"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const tournaments = await getAllTournaments();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(locale, path),
      alternates: { languages: localeAlternates(path) },
    })),
  );

  const tournamentEntries: MetadataRoute.Sitemap = tournaments.flatMap(
    (tournament) => {
      const path = `/tournaments/${tournament.slug}`;
      return routing.locales.map((locale) => ({
        url: absoluteUrl(locale, path),
        lastModified: tournament.updatedAt,
        alternates: { languages: localeAlternates(path) },
      }));
    },
  );

  return [...staticEntries, ...tournamentEntries];
}
