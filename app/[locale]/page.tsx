import Navbar from "@/components/Navbar";
import VideoHero from "@/components/VideoHero";
import TournamentCard from "@/components/TournamentCard";
import Container from "@/components/Container";
import { Tournament } from "@/data/types";
import tournaments from "@/data/tournaments.json";
import { useTranslations } from "next-intl";
import styles from "./page.module.css";

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <div className={styles.page}>
      <Navbar topScrollFull />
      <VideoHero />
      <main className={styles.main}>
        <Container maxWidth={1600}>
          <h2 className={styles.title}>{t("tournaments")}</h2>
          <div className={styles.list}>
            {(tournaments as Tournament[]).map((tournament) => (
              <TournamentCard key={tournament.id} tournament={tournament} />
            ))}
          </div>
        </Container>
      </main>
    </div>
  );
}
