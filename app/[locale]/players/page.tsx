import Header from "@/components/Header";
import SectionHeading from "@/components/SectionHeading";
import { getTranslations } from "next-intl/server";

import { getPlayerStats } from "@/features/players/stats-queries";

export default async function PlayersPage() {
  const t = await getTranslations("players");
  const stats = await getPlayerStats();

  return (
    <div>
      <Header animated={false} />

      <main className="px-6 pt-28 pb-12 sm:pt-32">
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
          <SectionHeading size="lg" as="h1">
            {t("title")}
          </SectionHeading>

          {stats.length === 0 ? (
            <p className="text-center text-zinc-600">{t("empty")}</p>
          ) : (
            <div className="overflow-x-auto rounded-lg bg-white">
              <table className="w-full text-left text-sm text-zinc-600">
                <thead>
                  <tr className="border-b border-zinc-200 text-xs uppercase text-zinc-400">
                    <th className="px-4 py-3 font-medium">{t("player")}</th>
                    <th className="px-4 py-3 font-medium">{t("played")}</th>
                    <th className="px-4 py-3 font-medium">{t("wins")}</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.map((row) => (
                    <tr key={row.playerId} className="border-b border-zinc-100 last:border-0">
                      <td className="px-4 py-3 font-medium text-zinc-700">
                        {row.displayName}
                      </td>
                      <td className="px-4 py-3">{row.played}</td>
                      <td className="px-4 py-3">{row.wins}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
