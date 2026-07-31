"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

export type SidebarItem = { id: string; label: string };

// Sticky navbar height + a small gap; also used by SidebarSections to size
// the scrollspy activation offset so a clicked section lands past the
// threshold (not exactly on it).
export const NAVBAR_OFFSET = 96;

function scrollToId(id: string, behavior: ScrollBehavior) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
  window.scrollTo({ top, behavior });
}

export default function Sidebar({
  items,
  activeId,
}: {
  items: SidebarItem[];
  activeId: string;
}) {
  const t = useTranslations("tournament");

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash && items.some((item) => item.id === hash)) {
      scrollToId(hash, "auto");
    }
    // Run once on mount only, to honor a deep link to a section.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (items.length === 0) return null;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    scrollToId(id, "smooth");
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      aria-label={t("sidebarNav")}
      className="sticky top-24 hidden w-48 shrink-0 self-start lg:block"
    >
      <ul className="flex flex-col gap-0.5">
        {items.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => handleClick(e, id)}
              className={cn(
                "block rounded-lg px-4 py-2.5 text-sm font-medium leading-tight text-gray-500 transition-colors hover:bg-nav-active-muted hover:text-gray-900",
                activeId === id &&
                  "bg-nav-active-strong text-gray-900 hover:bg-nav-active-strong",
              )}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
