import Header from "@/components/header";
import { getTranslations } from "next-intl/server";

import { getPlayerStats } from "@/features/players/stats-queries";
import { PlayersTable } from "@/features/players/players-table";

export default async function PlayersPage() {
  const t = await getTranslations("players");
  const allStats = await getPlayerStats();

  return (
    <div>
      <Header animated={false} />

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
