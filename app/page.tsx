import VideoHero from "@/components/VideoHero";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main} style={{ height: "5000px" }}>
        <VideoHero />
      </main>
    </div>
  );
}
