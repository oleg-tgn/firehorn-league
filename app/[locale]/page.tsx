import Header from "@/components/Header";
import VideoHero from "@/components/VideoHero";
import TournamentCard from "@/components/TournamentCard";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import { getAllTournaments } from "@/features/tournaments/queries";
import { getTranslations } from "next-intl/server";
import styles from "./page.module.css";

export default async function HomePage() {
  const t = await getTranslations("home");
  const tournaments = await getAllTournaments();

  return (
    <div className={styles.page}>
      <Header topScrollFull />
      <VideoHero />
      <main className={styles.main}>
        <Container maxWidth={1600}>
          <SectionHeading size="lg" as="h1">{t("tournaments")}</SectionHeading>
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
