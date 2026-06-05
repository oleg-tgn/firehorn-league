import Navbar from "@/components/Navbar";
import VideoHero from "@/components/VideoHero";
import TournamentCard from "@/components/TournamentCard";
import Container from "@/components/Container";
import { Tournament } from "@/data/types";
import tournaments from "@/data/tournaments.json";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <div className={styles.page}>
      <Navbar topScrollFull />
      <VideoHero />
      <main className={styles.main}>
        <Container maxWidth={1600}>
          <h2 className={styles.title}>Проведенные турниры</h2>
          <div className={styles.list}>
            {(tournaments as Tournament[]).map((t) => (
              <TournamentCard key={t.number} tournament={t} />
            ))}
          </div>
        </Container>
      </main>
    </div>
  );
}
