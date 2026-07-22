import Navbar from "@/components/Navbar";
import VideoHero from "@/components/VideoHero";
import TournamentCard from "@/components/TournamentCard";
import Container from "@/components/Container";
import { getAllTournaments } from "@/features/tournaments/queries";
import { getTranslations } from "next-intl/server";
import styles from "./page.module.css";

export default async function HomePage() {
  const t = await getTranslations("home");
  const tournaments = await getAllTournaments();

  return (
    <div className={styles.page}>
      <Navbar topScrollFull />
      <VideoHero />
      <main className={styles.main}>
        <Container maxWidth={1600}>
          <h2 className={styles.title}>{t("tournaments")}</h2>
          <div className={styles.list}>
            {tournaments.map((tournament) => (
              <TournamentCard key={tournament._id} tournament={tournament} />
            ))}
          </div>
        </Container>
      </main>
    </div>
  );
}
