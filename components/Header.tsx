"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import SocialLinks from "./SocialLinks";
import LanguageSwitcher from "./LanguageSwitcher";
import { cn } from "@/lib/utils";

type Props = {
  topScrollFull?: boolean;
  topScrollHeight?: number;
  animated?: boolean;
};

const navLinks = [
  { href: "/", label: "home" },
  { href: "/about", label: "about" },
] as const;

function NavLinks({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const t = useTranslations("nav");

  return (
    <nav className={className}>
      {navLinks.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          onClick={onNavigate}
          className="transition-colors duration-300 hover:text-red-700"
        >
          {t(label)}
        </Link>
      ))}
    </nav>
  );
}

export default function Header({
  topScrollFull = false,
  topScrollHeight = 200,
  animated = true,
}: Props) {
  const [scrolled, setScrolled] = useState(!animated);
  const [ready, setReady] = useState(!animated);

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
        <div className="relative mx-auto flex w-full max-w-[1900px] items-start justify-between px-7.5">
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
          </div>
        </div>
      </header>
    </>
  );
}
