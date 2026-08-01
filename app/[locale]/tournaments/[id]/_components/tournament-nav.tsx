import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";

import { AppLocale } from "@/data/types";
import type { TournamentDTO } from "@/features/tournaments/queries";

type Props = {
  locale: AppLocale;
  prev?: TournamentDTO;
  next?: TournamentDTO;
};

type NavLinkProps = {
  direction: "prev" | "next";
  tournament: TournamentDTO;
  locale: AppLocale;
  label: string;
};

function TournamentNavLink({
  direction,
  tournament,
  locale,
  label,
}: NavLinkProps) {
  const arrow = (
    <span className="shrink-0 text-xl">{direction === "prev" ? "←" : "→"}</span>
  );
  const text = (
    <span className="flex min-w-0 flex-col gap-0.5 overflow-hidden text-sm leading-[1.3]">
      <span className="hidden text-xs uppercase tracking-widest text-zinc-500 sm:block">
        {label}
      </span>
      <span className="truncate text-zinc-700 transition-colors duration-200 group-hover:text-zinc-950">
        #{tournament.number} {tournament.title[locale]}
      </span>
    </span>
  );

  return (
    <Link
      href={`/tournaments/${tournament.slug}`}
      className="group pointer-events-auto flex min-w-0 max-w-[40vw] items-center gap-2.5 rounded-2xl bg-white/90 px-4 py-2.5 text-zinc-700 no-underline shadow-md transition-[box-shadow,background-color] duration-200 hover:bg-white hover:shadow-xl"
    >
      {direction === "prev" ? (
        <>
          {arrow}
          {text}
        </>
      ) : (
        <>
          {text}
          {arrow}
        </>
      )}
    </Link>
  );
}

export default async function TournamentNav({ locale, prev, next }: Props) {
  if (!prev && !next) return null;

  const t = await getTranslations("tournament");

  return (
    <nav className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex items-center justify-between px-6">
      <div className="flex flex-1 justify-start">
        {prev && (
          <TournamentNavLink
            direction="prev"
            tournament={prev}
            locale={locale}
            label={t("prev")}
          />
        )}
      </div>

      <div className="flex flex-1 justify-end">
        {next && (
          <TournamentNavLink
            direction="next"
            tournament={next}
            locale={locale}
            label={t("next")}
          />
        )}
      </div>
    </nav>
  );
}
