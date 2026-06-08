import Image from "next/image";
import Link from "next/link";
import { Tournament } from "@/data/types";
import styles from "./Tournament.module.css";

import { getLocale } from "next-intl/server";
import { AppLocale } from "@/data/types";

export default async function TournamentCard({
  tournament,
}: {
  tournament: Tournament;
}) {
  const locale = (await getLocale()) as AppLocale;

  return (
    <Link href={`/tournaments/${tournament.number}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <Image
          src={tournament.image}
          alt={tournament.title[locale]}
          fill
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>
          <span className={styles.number}>#{tournament.number}</span>
          {tournament.title[locale]}
        </h3>
        <p className={styles.meta}>
          {tournament.date}
          <br />
          {tournament.address[locale]}
        </p>
      </div>
    </Link>
  );
}
