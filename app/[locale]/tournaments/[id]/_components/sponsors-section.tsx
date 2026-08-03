import Image from "next/image";
import { getTranslations } from "next-intl/server";

import SectionHeading from "@/components/section-heading";
import type { TournamentDTO } from "@/features/tournaments/queries";

type Props = {
  sponsors: TournamentDTO["sponsors"];
};

export default async function SponsorsSection({ sponsors }: Props) {
  const t = await getTranslations("tournament");

  return (
    <>
      <SectionHeading>{t("sponsors")}</SectionHeading>
      <div className="flex flex-wrap justify-center gap-4">
        {sponsors.map((sponsor) => {
          const content = (
            <div className="flex h-16 w-32 items-center justify-center p-2 sm:h-30 sm:w-60 sm:p-4">
              {sponsor.logo ? (
                <div className="relative h-full w-full">
                  <Image
                    src={sponsor.logo}
                    alt={sponsor.name}
                    fill
                    sizes="(max-width: 639px) 112px, 208px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <span className="text-center text-sm font-medium text-zinc-600">
                  {sponsor.name}
                </span>
              )}
            </div>
          );

          return sponsor.url ? (
            <a
              key={sponsor.name}
              href={sponsor.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block cursor-pointer no-underline transition-transform duration-200 hover:scale-105"
            >
              {content}
            </a>
          ) : (
            <div key={sponsor.name}>{content}</div>
          );
        })}
      </div>
    </>
  );
}
