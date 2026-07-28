import { useTranslations } from "next-intl";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const t = useTranslations("footer");

  return (
    <footer className="flex flex-col items-center text-center text-xl leading-6 text-white gap-2 mt-10 mb-24 lg:my-25">
      <div className="text-lg text-zinc-600 lg:text-xl">{t("title")}</div>
      <SocialLinks size={26} color="dark" />
    </footer>
  );
}
