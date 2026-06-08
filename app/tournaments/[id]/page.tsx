import { notFound } from "next/navigation";
import Link from "next/link";

import Navbar from "@/components/Navbar";
import Container from "@/components/Container";

import tournaments from "@/data/tournaments.json";
import styles from "./page.module.css";

export function generateStaticParams() {
  return tournaments.map((tournament) => ({ id: tournament.id }));
}

export const dynamicParams = false;

type Props = {
  params: Promise<{ id: string }>;
};

export default async function HomePage({ params }: Props) {
  const { id } = await params;
  const tournament = tournaments.find((t) => t.id === id);

  if (!tournament) notFound();

  const num = Number(tournament.number);
  const prev = tournaments.find((t) => Number(t.number) === num - 1);
  const next = tournaments.find((t) => Number(t.number) === num + 1);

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
          <h1 className={styles.bannerTitle}>{tournament.title}</h1>
          <div className={styles.bannerMeta}>
            <span>{tournament.date}</span>
            <span>{tournament.address}</span>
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
                  <span className={styles.bannerNavHint}>Предыдущий</span>
                  <span>
                    #{prev.number} {prev.title}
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
                  <span className={styles.bannerNavHint}>Следующий</span>
                  <span>
                    #{next.number} {next.title}
                  </span>
                </span>
                <span className={styles.bannerNavArrow}>→</span>
              </Link>
            )}
          </div>
        </nav>
      </div>

      <main className={styles.main}>
        <Container maxWidth={900}>
          {(tournament.links.youtubeIframe ||
            tournament.links.youtubeIframe2) && (
            <section className={styles.section}>
              <h2 className="subtitle">Трансляция</h2>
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
            <section className={styles.section}>
              <h2 className="subtitle">Турнирная таблица</h2>
              <div className={styles.tableWrapper}>
                <iframe src={tournament.links.tableIframe} allowFullScreen />
              </div>
            </section>
          )}

          {"winners" in tournament && tournament.winners && (
            <section className={styles.section}>
              <h2 className="subtitle">Победители</h2>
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
            <section className={styles.section}>
              <h2 className="subtitle">Составы команд</h2>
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
        </Container>
      </main>
    </div>
  );
}
