import Image from "next/image";
import Link from "next/link";
import { Tournament } from "@/data/types";
import styles from "./Tournament.module.css";

export default function TournamentCard({
  tournament,
}: {
  tournament: Tournament;
}) {
  return (
    <Link href={`/tournaments/${tournament.number}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={tournament.image}
          alt={tournament.title}
          width={156}
          height={144}
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>
          <span className={styles.number}>#{tournament.number}</span>
          {tournament.title}
        </h3>
        <p className={styles.meta}>
          {tournament.date}
          <br />
          {tournament.address}
        </p>
      </div>
    </Link>
  );
}
