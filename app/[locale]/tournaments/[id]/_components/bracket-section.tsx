import { getTranslations } from "next-intl/server";

import IframeWithLoader from "@/components/iframe-with-loader";
import SectionHeading from "@/components/section-heading";
import { AppLocale } from "@/data/types";

type Props = {
  challongeId: string;
  locale: AppLocale;
};

export default async function BracketSection({ challongeId, locale }: Props) {
  const t = await getTranslations("tournament");

  return (
    <>
      <SectionHeading>{t("bracket")}</SectionHeading>
      <div className="h-150 w-full">
        <IframeWithLoader
          className="h-full w-full rounded-lg border-0"
          src={`https://challonge.com/${locale}/${challongeId}/module`}
          allowFullScreen
          width="100%"
          height="300"
        />
      </div>
    </>
  );
}
