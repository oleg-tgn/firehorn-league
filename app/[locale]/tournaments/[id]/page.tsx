import { notFound } from "next/navigation";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import TournamentSidebar from "@/components/TournamentSidebar";
import type { SidebarSection } from "@/components/TournamentSidebar";

import { getTranslations } from "next-intl/server";

import tournaments from "@/data/tournaments.json";
import styles from "./page.module.css";
import { AppLocale } from "@/data/types";

export function generateStaticParams() {
  return tournaments.map((tournament) => ({ id: tournament.id }));
}

export const dynamicParams = false;

type Props = {
  params: Promise<{ id: string; locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { id, locale: rawLocale } = await params;
  const locale = rawLocale as AppLocale;
  const t = await getTranslations("tournament");

  const tournament = tournaments.find((t) => t.id === id);

  if (!tournament) notFound();

  const num = Number(tournament.number);
  const prev = tournaments.find((t) => Number(t.number) === num - 1);
  const next = tournaments.find((t) => Number(t.number) === num + 1);

  const sidebarSections: SidebarSection[] = [];
  if (tournament.links.youtubeIframe || tournament.links.youtubeIframe2)
    sidebarSections.push({ id: "broadcast", label: t("broadcast") });
  if (tournament.links.tableIframe)
    sidebarSections.push({ id: "bracket", label: t("bracket") });
  if ("winners" in tournament && tournament.winners)
    sidebarSections.push({ id: "winners", label: t("winners") });
  if ("teams" in tournament && tournament.teams)
    sidebarSections.push({ id: "teams", label: t("teams") });

  return (
    <div>
      <Navbar topScrollHeight={70} />

      <div
        className={styles.banner}
        style={{ backgroundImage: `url(${tournament.image})` }}
      >
        <div className={styles.bannerContent}>
          <span className={styles.bannerNumber}>
            Турнир #{tournament.number}
          </span>
          <h1 className={styles.bannerTitle}>{tournament.title[locale]}</h1>
          <div className={styles.bannerMeta}>
            <span>{tournament.date}</span>
            <span>{tournament.address[locale]}</span>
          </div>
        </div>

        <nav className={styles.bannerNav}>
          <div className={styles.bannerNavSide}>
            {prev && (
              <Link
                href={`/tournaments/${prev.id}`}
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
                href={`/tournaments/${next.id}`}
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
            {(tournament.links.youtubeIframe ||
              tournament.links.youtubeIframe2) && (
              <section id="broadcast" className={styles.section}>
                <h2 className="subtitle">{t("broadcast")}</h2>
                <div className={styles.videos}>
                  {tournament.links.youtubeIframe && (
                    <div className={styles.videoWrapper}>
                      <iframe
                        src={tournament.links.youtubeIframe}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}
                  {tournament.links.youtubeIframe2 && (
                    <div className={styles.videoWrapper}>
                      <iframe
                        src={tournament.links.youtubeIframe2}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}
                </div>
              </section>
            )}

            {tournament.links.tableIframe && (
              <section id="bracket" className={styles.section}>
                <h2 className="subtitle">{t("bracket")}</h2>
                <div className={styles.tableWrapper}>
                  <iframe
                    src={`https://challonge.com/${locale}/${tournament.links.tableIframe}/module`}
                    allowFullScreen
                    width="100%"
                    height="300"
                    allowTransparency={true}
                  />
                </div>
              </section>
            )}

            {"winners" in tournament && tournament.winners && (
              <section id="winners" className={styles.section}>
                <h2 className="subtitle">{t("winners")}</h2>
                <ol className={styles.winners}>
                  {tournament.winners.map((name, i) => (
                    <li key={i} className={styles.winnersItem}>
                      {name}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {"teams" in tournament && tournament.teams && (
              <section id="teams" className={styles.section}>
                <h2 className="subtitle">{t("teams")}</h2>
                <div className={styles.teams}>
                  {tournament.teams.map((team) => (
                    <div key={team.name} className={styles.team}>
                      <h3 className={styles.teamName}>{team.name}</h3>
                      <ul className={styles.participants}>
                        {team.participants.map((p, i) => (
                          <li key={i} className={styles.participant}>
                            {p}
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
