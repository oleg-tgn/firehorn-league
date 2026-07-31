import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import SocialLinks from "./SocialLinks";

const navLinks = [
  { href: "/", label: "home" },
  { href: "/about", label: "about" },
] as const;

export default function Footer() {
  const tNav = useTranslations("nav");

  return (
    <footer className="mt-auto mb-0 bg-zinc-200 pt-10 pb-25 text-zinc-600 lg:mt-25 sm:pb-10">
      <div className="mx-auto flex gap-15 px-8 items-start flex-row sm:justify-center sm:gap-30 md:gap-40 lg:gap-50">
        <div className="flex flex-col items-start">
          <nav className="flex flex-col items-start gap-3 text-base">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="transition-colors duration-300 uppercase hover:text-red-700"
              >
                {tNav(label)}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex flex-col items-start gap-4">
          <SocialLinks color="dark" variant="vertical" />
        </div>
      </div>
    </footer>
  );
}
