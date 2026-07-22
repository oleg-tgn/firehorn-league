import { notFound } from "next/navigation";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import TournamentSidebar from "@/components/TournamentSidebar";
import type { SidebarSection } from "@/components/TournamentSidebar";

import { getTranslations } from "next-intl/server";

import {
  getAllTournaments,
  getTournamentBySlug,
} from "@/features/tournaments/queries";
import { formatTournamentDate } from "@/lib/utils";
import styles from "./page.module.css";
import { AppLocale } from "@/data/types";

type Props = {
  params: Promise<{ id: string; locale: string }>;
};

export default async function TournamentPage({ params }: Props) {
  const { id, locale: rawLocale } = await params;
  const locale = rawLocale as AppLocale;
  const t = await getTranslations("tournament");

  const tournament = await getTournamentBySlug(id);
  if (!tournament) notFound();

  const number = tournament.number;

  // Sorted number desc by getAllTournaments(); only used to find neighbors.
  const all = await getAllTournaments();
  const prev = all.find((tt) => tt.number === number - 1);
  const next = all.find((tt) => tt.number === number + 1);

  const dateLabel = formatTournamentDate(tournament.date, locale);

  const sidebarSections: SidebarSection[] = [];
  if (tournament.videos.length > 0)
    sidebarSections.push({ id: "broadcast", label: t("broadcast") });
  if (tournament.bracket?.challongeId)
    sidebarSections.push({ id: "bracket", label: t("bracket") });
  if (
    tournament.format === "individual" &&
    tournament.individualStandings.length > 0
  )
    sidebarSections.push({ id: "winners", label: t("winners") });
  if (tournament.format === "team" && tournament.teams.length > 0)
    sidebarSections.push({ id: "teams", label: t("teams") });

  return (
    <div>
      <Navbar topScrollHeight={70} />

      <div
        className={styles.banner}
        style={{
          backgroundImage: tournament.banner?.desktop
            ? `url(${tournament.banner.desktop})`
            : undefined,
        }}
      >
        <div className={styles.bannerContent}>
          <span className={styles.bannerNumber}>
            Турнир #{tournament.number}
          </span>
          <h1 className={styles.bannerTitle}>{tournament.title[locale]}</h1>
          <div className={styles.bannerMeta}>
            {dateLabel && <span>{dateLabel}</span>}
            {tournament.venue?.address?.[locale] && (
              <span>{tournament.venue.address[locale]}</span>
            )}
          </div>
        </div>

        <nav className={styles.bannerNav}>
          <div className={styles.bannerNavSide}>
            {prev && (
              <Link
                href={`/tournaments/${prev.slug}`}
                className={styles.bannerNavLink}
              >
                <span className={styles.bannerNavArrow}>←</span>
                <span className={styles.bannerNavLabel}>
                  <span className={styles.bannerNavHint}>{t("prev")}</span>
                  <span>
                    #{prev.number} {prev.title[locale]}
                  </span>
                </span>
              </Link>
            )}
          </div>

          <div
            className={styles.bannerNavSide + " " + styles.bannerNavSideRight}
          >
            {next && (
              <Link
                href={`/tournaments/${next.slug}`}
                className={styles.bannerNavLink}
              >
                <span className={styles.bannerNavLabel}>
                  <span className={styles.bannerNavHint}>{t("next")}</span>
                  <span>
                    #{next.number} {next.title[locale]}
                  </span>
                </span>
                <span className={styles.bannerNavArrow}>→</span>
              </Link>
            )}
          </div>
        </nav>
      </div>

      <main className={styles.main}>
        <div className={styles.layout}>
          <TournamentSidebar sections={sidebarSections} />
          <div className={styles.content}>
            {tournament.videos.length > 0 && (
              <section id="broadcast" className={styles.section}>
                <h2 className="subtitle">{t("broadcast")}</h2>
                <div className={styles.videos}>
                  {tournament.videos.map((video, i) => (
                    <div key={i} className={styles.videoWrapper}>
                      <iframe
                        src={video.youtubeUrl}
                        title={video.title || undefined}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}

            {tournament.bracket?.challongeId && (
              <section id="bracket" className={styles.section}>
                <h2 className="subtitle">{t("bracket")}</h2>
                <div className={styles.tableWrapper}>
                  <iframe
                    src={`https://challonge.com/${locale}/${tournament.bracket.challongeId}/module`}
                    allowFullScreen
                    width="100%"
                    height="300"
                    allowTransparency={true}
                  />
                </div>
              </section>
            )}

            {tournament.format === "individual" &&
              tournament.individualStandings.length > 0 && (
                <section id="winners" className={styles.section}>
                  <h2 className="subtitle">{t("winners")}</h2>
                  <ol className={styles.winners}>
                    {[...tournament.individualStandings]
                      .sort((a, b) => a.place - b.place)
                      .map((standing) => (
                        <li key={standing.place} className={styles.winnersItem}>
                          {standing.name}
                          {standing.nick ? ` (${standing.nick})` : ""}
                        </li>
                      ))}
                  </ol>
                </section>
              )}

            {tournament.format === "team" && tournament.teams.length > 0 && (
              <section id="teams" className={styles.section}>
                <h2 className="subtitle">{t("teams")}</h2>
                <div className={styles.teams}>
                  {tournament.teams.map((team) => (
                    <div key={team.name} className={styles.team}>
                      <h3 className={styles.teamName}>
                        {team.name}
                        {team.place ? ` — ${team.place}` : ""}
                      </h3>
                      <ul className={styles.participants}>
                        {team.players.map((player, i) => (
                          <li key={i} className={styles.participant}>
                            {player.name}
                            {player.nick ? ` (${player.nick})` : ""}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
