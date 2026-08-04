"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./ui/accordion";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "./ui/navigation-menu";
import { cn } from "@/lib/utils";
import { navLinks } from "@/lib/nav-links";
import type { TournamentDTO } from "@/features/tournaments/queries";
import type { AppLocale } from "@/data/types";

type Props = {
  tournaments: TournamentDTO[];
};

// Home is dropped from the header nav — the logo already links there. It
// stays in navLinks (and the footer) since the footer has no logo shortcut.
const headerLinks = navLinks.filter((link) => link.href !== "/");

// Shared by the top-level nav items in both the desktop bar and the mobile
// sheet (Tournaments, News, About, Contacts, ...).
const navItemClass =
  "uppercase tracking-wide transition-colors duration-300 hover:text-nav-active";

function DesktopNav({
  tournaments,
  className,
}: {
  tournaments: TournamentDTO[];
  className?: string;
}) {
  const t = useTranslations("nav");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const tournamentsActive = pathname.startsWith("/tournaments");

  return (
    <NavigationMenu viewport={false} className={className}>
      <NavigationMenuList className="gap-6 lg:gap-10">
        <NavigationMenuItem>
          <NavigationMenuTrigger
            className={cn(
              navigationMenuTriggerStyle(),
              "h-auto bg-transparent p-0 text-base font-normal hover:bg-transparent focus:bg-transparent data-open:bg-transparent data-open:hover:bg-transparent data-open:focus:bg-transparent data-popup-open:bg-transparent data-popup-open:hover:bg-transparent",
              navItemClass,
              "data-open:text-nav-active data-popup-open:text-nav-active",
              tournamentsActive && "text-nav-active",
            )}
          >
            {t("tournaments")}
          </NavigationMenuTrigger>
          <NavigationMenuContent className="w-xl max-w-[90vw] md:w-xl">
            {tournaments.length > 0 ? (
              <ul
                className="grid grid-flow-col gap-x-6 gap-y-0.5 text-base normal-case"
                style={{
                  gridTemplateRows: `repeat(${Math.ceil(tournaments.length / 2)}, auto)`,
                }}
              >
                {tournaments.map((tournament) => {
                  const isActive =
                    pathname === `/tournaments/${tournament.slug}`;

                  return (
                    <li key={tournament._id}>
                      <NavigationMenuLink
                        asChild
                        className={cn(
                          "text-zinc-900 hover:bg-nav-active-muted",
                          isActive &&
                            "bg-nav-active-strong hover:bg-nav-active-strong",
                        )}
                      >
                        <Link href={`/tournaments/${tournament.slug}`}>
                          <span className="text-zinc-600">
                            #{tournament.number}
                          </span>{" "}
                          {tournament.title[locale]}
                        </Link>
                      </NavigationMenuLink>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </NavigationMenuContent>
        </NavigationMenuItem>
        {headerLinks.map(({ href, label }) => {
          const isActive = pathname.startsWith(href);

          return (
            <NavigationMenuItem key={href}>
              <NavigationMenuLink
                asChild
                className="bg-transparent p-0 text-base hover:bg-transparent focus:bg-transparent"
              >
                <Link
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(navItemClass, isActive && "text-nav-active")}
                >
                  {t(label)}
                </Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          );
        })}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function MobileNav({
  tournaments,
  onNavigate,
}: {
  tournaments: TournamentDTO[];
  onNavigate?: () => void;
}) {
  const t = useTranslations("nav");
  const locale = useLocale() as AppLocale;
  const pathname = usePathname();
  const tournamentsActive = pathname.startsWith("/tournaments");

  return (
    <nav className="flex flex-col gap-6 text-lg uppercase text-zinc-100">
      <Accordion
        type="single"
        collapsible
        defaultValue={tournamentsActive ? "tournaments" : undefined}
      >
        <AccordionItem value="tournaments" className="rounded-none">
          <AccordionTrigger
            className={cn(
              "border-none bg-transparent p-0 text-lg text-zinc-100 hover:bg-transparent",
              navItemClass,
              tournamentsActive && "text-nav-active",
            )}
          >
            {t("tournaments")}
          </AccordionTrigger>
          {tournaments.length > 0 ? (
            <AccordionContent className="max-h-64 overflow-y-auto px-0! pt-4 pb-0 text-base normal-case text-zinc-400 [&_a]:no-underline">
              <ul className="flex flex-col gap-3">
                {tournaments.map((tournament) => {
                  const isActive =
                    pathname === `/tournaments/${tournament.slug}`;

                  return (
                    <li key={tournament._id}>
                      <Link
                        href={`/tournaments/${tournament.slug}`}
                        onClick={onNavigate}
                        className={cn(
                          "transition-colors duration-300 hover:text-nav-active!",
                          isActive && "text-nav-active",
                        )}
                      >
                        <span>#{tournament.number}</span>{" "}
                        {tournament.title[locale]}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </AccordionContent>
          ) : null}
        </AccordionItem>
      </Accordion>
      {headerLinks.map(({ href, label }) => {
        const isActive = pathname.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(navItemClass, isActive && "text-nav-active")}
          >
            {t(label)}
          </Link>
        );
      })}
    </nav>
  );
}

export default function HeaderClient({ tournaments }: Props) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [homeScrolled, setHomeScrolled] = useState(false);
  const [homeReady, setHomeReady] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrolled = isHome ? homeScrolled : true;
  const ready = isHome ? homeReady : true;

  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => {
      setHomeScrolled(window.scrollY > window.innerHeight * 0.25);
    };
    onScroll();
    const raf = requestAnimationFrame(() => setHomeReady(true));
    window.addEventListener("scroll", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);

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
          <DesktopNav
            tournaments={tournaments}
            className="absolute left-1/2 top-0 hidden h-16 max-w-none -translate-x-1/2 items-center text-base uppercase text-zinc-100 lg:flex"
          />
          <div className="flex h-16 items-center gap-5 sm:gap-8">
            <div className="hidden items-center gap-5 lg:flex lg:gap-8">
              <SocialLinks color="light" />
            </div>
            <LanguageSwitcher />
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger
                aria-label={t("menu")}
                className={cn(
                  "flex h-9 w-9 rounded items-center justify-center text-zinc-100 transition-colors duration-300 hover:bg-white/10 lg:hidden",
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
                    className="flex h-9 w-9 items-center justify-center rounded text-zinc-100 transition-colors duration-300 hover:bg-white/10"
                  >
                    <XIcon className="h-7 w-7" />
                  </SheetClose>
                </SheetHeader>
                <MobileNav
                  tournaments={tournaments}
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
