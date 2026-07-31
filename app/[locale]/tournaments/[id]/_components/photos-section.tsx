import { getTranslations } from "next-intl/server";
import { FaVk } from "react-icons/fa";
import { SiGooglephotos } from "react-icons/si";
import { FiExternalLink } from "react-icons/fi";

import SectionHeading from "@/components/section-heading";
import type { TournamentDTO } from "@/features/tournaments/queries";

import PhotoGallery from "./photo-gallery";

type Props = {
  photos: TournamentDTO["photos"];
  vkPhotoUrl: string;
  googlePhotoUrl: string;
};

export default async function PhotosSection({
  photos,
  vkPhotoUrl,
  googlePhotoUrl,
}: Props) {
  const t = await getTranslations("tournament");

  return (
    <>
      <SectionHeading>{t("photos")}</SectionHeading>

      {(vkPhotoUrl || googlePhotoUrl) && (
        <>
          <p className="mb-4 text-sm text-zinc-600">{t("photosCaption")}</p>
          <div className="mb-8 flex flex-wrap gap-3">
            {vkPhotoUrl && (
              <a
                href={vkPhotoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-base font-semibold text-zinc-600 no-underline shadow transition-[box-shadow,color] duration-200 hover:text-zinc-800 hover:shadow-md"
              >
                <FaVk size={20} />
                {t("vkAlbum")}
                <FiExternalLink size={14} className="text-zinc-400" />
              </a>
            )}
            {googlePhotoUrl && (
              <a
                href={googlePhotoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-base font-semibold text-zinc-600 no-underline shadow transition-[box-shadow,color] duration-200 hover:text-zinc-800 hover:shadow-md"
              >
                <SiGooglephotos size={20} />
                {t("googleAlbum")}
                <FiExternalLink size={14} className="text-zinc-400" />
              </a>
            )}
          </div>
        </>
      )}

      {photos.length > 0 && (
        <>
          <p className="mb-4 text-sm text-zinc-600">{t("highlights")}:</p>
          <PhotoGallery photos={photos} altFallback={t("photos")} />
        </>
      )}
    </>
  );
}
