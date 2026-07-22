import Image from "next/image";
import Link from "next/link";
import type { TournamentDTO } from "@/features/tournaments/queries";
import { formatTournamentDate } from "@/lib/utils";
import styles from "./Tournament.module.css";

import { getLocale } from "next-intl/server";
import { AppLocale } from "@/data/types";

export default async function TournamentCard({
  tournament,
}: {
  tournament: TournamentDTO;
}) {
  const locale = (await getLocale()) as AppLocale;

  const dateLabel = formatTournamentDate(tournament.date, locale);

  return (
    <Link href={`/tournaments/${tournament.slug}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        {tournament.banner?.desktop && (
          <Image
            src={tournament.banner.desktop}
            alt={tournament.title[locale]}
            fill
            className={styles.image}
          />
        )}
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>
          <span className={styles.number}>#{tournament.number}</span>
          {tournament.title[locale]}
        </h3>
        <p className={styles.meta}>
          {dateLabel}
          <br />
          {tournament.venue?.address?.[locale]}
        </p>
      </div>
    </Link>
  );
}
