"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { MenuIcon, XIcon } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import SocialLinks from "./social-links";
import LanguageSwitcher from "./language-switcher";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from "./ui/sheet";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/nav-links";

type Props = {
  topScrollFull?: boolean;
  topScrollHeight?: number;
  animated?: boolean;
};

function NavLinks({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const t = useTranslations("nav");
  const pathname = usePathname();

  return (
    <nav className={className}>
      {navLinks.map(({ href, label }) => {
        const isActive = href !== "/" && pathname.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "transition-colors duration-300 hover:text-nav-active",
              isActive && "text-nav-active",
            )}
          >
            {t(label)}
          </Link>
        );
      })}
    </nav>
  );
}

export default function Header({
  topScrollFull = false,
  topScrollHeight = 200,
  animated = true,
}: Props) {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(!animated);
  const [ready, setReady] = useState(!animated);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!animated) return;
    const onScroll = () => {
      const scrollHeight = topScrollFull
        ? window.innerHeight * 0.25
        : topScrollHeight;
      setScrolled(window.scrollY > scrollHeight);
    };
    onScroll();
    requestAnimationFrame(() => setReady(true));
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [animated, topScrollFull, topScrollHeight]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 z-100 w-full py-2 transition-[height,background-color] duration-500 ease-in-out",
          scrolled
            ? "h-20 bg-zinc-900/95 backdrop-blur-sm"
            : "h-35 bg-transparent",
          !ready && "transition-none",
        )}
      >
        <div className="relative mx-auto flex w-full max-w-[1900px] items-start justify-between px-7">
          <Link href="/" className="flex shrink-0 items-center">
            <Image
              src="/logo.svg"
              alt="Fire Horn League"
              width={150}
              height={150}
              priority
              className={cn(
                "transition-[width,height] duration-500 ease-in-out",
                scrolled
                  ? "h-15 w-15"
                  : "h-20 w-20 md:h-28 md:w-28 lg:h-37 lg:w-37",
                !ready && "transition-none",
              )}
            />
          </Link>
          <NavLinks className="absolute left-1/2 top-0 hidden h-16 -translate-x-1/2 items-center gap-6 text-base uppercase text-zinc-100 lg:flex lg:gap-10" />
          <div className="flex h-16 items-center gap-5 sm:gap-8">
            <div className="hidden items-center gap-5 lg:flex lg:gap-8">
              <SocialLinks color="light" />
            </div>
            <LanguageSwitcher />
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger
                aria-label={t("menu")}
                className={cn(
                  "flex h-7 w-7 items-center justify-center text-zinc-100 transition-colors duration-300 hover:text-nav-active lg:hidden",
                  isMenuOpen && "invisible",
                )}
              >
                <MenuIcon className="h-7 w-7" />
              </SheetTrigger>
              <SheetContent
                side="right"
                showCloseButton={false}
                className="flex w-4/5 flex-col px-7 py-2 sm:max-w-xs"
              >
                <SheetHeader className="flex flex-row justify-end h-16 px-0">
                  <SheetClose
                    aria-label={t("menu")}
                    className="flex h-7 w-7 items-center justify-center text-zinc-100 transition-colors duration-300 hover:text-nav-active"
                  >
                    <XIcon className="h-7 w-7" />
                  </SheetClose>
                </SheetHeader>
                <NavLinks
                  className="flex flex-col gap-6 text-lg uppercase text-zinc-100"
                  onNavigate={() => setIsMenuOpen(false)}
                />
                <div className="flex border-t border-zinc-800 py-4">
                  <SocialLinks color="light" variant="vertical" />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  );
}
