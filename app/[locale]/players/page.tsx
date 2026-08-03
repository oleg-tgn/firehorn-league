import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { getPlayerStats } from "@/features/players/stats-queries";
import { PlayersTable } from "@/features/players/players-table";
import { AppLocale } from "@/data/types";
import { absoluteUrl, localeAlternates, pageOpenGraph } from "@/lib/site-config";

type Props = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.players" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: absoluteUrl(locale, "/players"),
      languages: localeAlternates("/players"),
    },
    openGraph: pageOpenGraph(locale, "/players"),
  };
}

export default async function PlayersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("players");
  const allStats = await getPlayerStats();

  return (
    <div>
      <main className="px-6 pt-28 pb-12 sm:pt-32">
        <div className="mx-auto flex max-w-4xl flex-col gap-6">
          {allStats.length === 0 ? (
            <p className="text-center text-zinc-600">{t("empty")}</p>
          ) : (
            <PlayersTable data={allStats} />
          )}
        </div>
      </main>
    </div>
  );
}
