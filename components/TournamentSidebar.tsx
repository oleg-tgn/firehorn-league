"use client";
import { useEffect, useState } from "react";
import styles from "./TournamentSidebar.module.css";

export type SidebarSection = { id: string; label: string };

export default function TournamentSidebar({
  sections,
}: {
  sections: SidebarSection[];
}) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    if (sections.length === 0) return;

    const OFFSET = 96; // высота навбара + небольшой зазор

    const getActiveId = (): string => {
      // Если долистали до конца страницы — активируем последний раздел
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        return sections[sections.length - 1].id;
      }

      const detectionY = window.scrollY + OFFSET;
      let active = sections[0].id;

      for (const { id } of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= detectionY) {
          active = id;
        }
      }

      return active;
    };

    const onScroll = () => setActiveId(getActiveId());

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections]);

  if (sections.length === 0) return null;

  return (
    <nav className={styles.sidebar} aria-label="Навигация по разделам">
      <ul className={styles.list}>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className={`${styles.link} ${activeId === id ? styles.active : ""}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(id);
                if (!el) return;
                const NAVBAR = 80; // высота sticky-навбара
                const GAP = 16; // небольшой отступ сверху
                const top =
                  el.getBoundingClientRect().top +
                  window.scrollY -
                  NAVBAR -
                  GAP;
                window.scrollTo({ top, behavior: "smooth" });
              }}
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
