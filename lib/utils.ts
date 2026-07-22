import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { AppLocale } from "@/data/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatTournamentDate(
  date: string | undefined,
  locale: AppLocale,
): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString(
    locale === "ru" ? "ru-RU" : "en-US",
    { year: "numeric", month: "long", day: "numeric" },
  );
}
