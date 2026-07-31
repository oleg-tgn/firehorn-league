import { getTranslations } from "next-intl/server";

import IframeWithLoader from "@/components/iframe-with-loader";
import SectionHeading from "@/components/section-heading";
import type { TournamentDTO } from "@/features/tournaments/queries";

type Props = {
  videos: TournamentDTO["videos"];
};

export default async function StreamSection({ videos }: Props) {
  const t = await getTranslations("tournament");

  return (
    <>
      <SectionHeading>{t("stream")}</SectionHeading>
      <div className="flex flex-col gap-6">
        {videos.map((video, i) => (
          <div key={i} className="relative aspect-video">
            <IframeWithLoader
              className="absolute inset-0 h-full w-full rounded-lg border-0"
              src={video.youtubeUrl}
              title={video.title || undefined}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        ))}
      </div>
    </>
  );
}
