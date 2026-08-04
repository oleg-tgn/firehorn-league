"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { AppLocale } from "@/data/types";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const localeLabels: Record<AppLocale, string> = {
  ru: "RU",
  en: "EN",
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("nav");

  return (
    <Select
      value={locale}
      onValueChange={(nextLocale) => {
        router.replace(pathname, {
          locale: nextLocale as AppLocale,
          scroll: false,
        });
      }}
    >
      <SelectTrigger
        size="sm"
        aria-label={t("language")}
        className="border-white/20 bg-transparent text-white hover:bg-white/10 data-[size=sm]:h-8 dark:bg-transparent dark:hover:bg-white/10"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        position="popper"
        align="end"
        sideOffset={6}
        className="z-110 min-w-16 border-none bg-neutral-100/95 text-white ring-0 backdrop-blur-sm"
      >
        {routing.locales.map((code) => (
          <SelectItem
            key={code}
            value={code}
            className="text-zinc-600 focus:bg-neutral-300/95 focus:text-zinc-600"
          >
            {localeLabels[code]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
