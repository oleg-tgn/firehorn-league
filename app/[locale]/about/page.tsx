import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/section-heading";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AppLocale } from "@/data/types";
import { absoluteUrl, localeAlternates, pageOpenGraph } from "@/lib/site-config";

const founders = [
  { id: "sorokin", icon: "/shako.webp" },
  { id: "stelmakh", icon: "/garen.webp" },
];

type Props = {
  params: Promise<{ locale: AppLocale }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata.about" });

  return {
    title: t("title"),
    description: t("description"),
    alternates: {
      canonical: absoluteUrl(locale, "/about"),
      languages: localeAlternates("/about"),
    },
    openGraph: pageOpenGraph(locale, "/about"),
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("about");
  const body = t.raw("nameOrigin.body") as string[];

  return (
    <div>
      <main className="px-6 pt-28 pb-12 sm:pt-32">
        <div className="mx-auto flex max-w-3xl flex-col gap-16">
          <section className="flex flex-col gap-4">
            <SectionHeading size="lg" as="h1">
              {t("title")}
            </SectionHeading>
            <div className="flex flex-col gap-4 text-zinc-600">
              {body.map((paragraph, index) => (
                <p key={index} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4">
            <SectionHeading size="md" as="h2">
              {t("founders.heading")}
            </SectionHeading>
            <div className="flex justify-center gap-16">
              {founders.map((founder) => {
                const name = t(`founders.names.${founder.id}`);
                return (
                  <div
                    key={founder.id}
                    className="flex flex-col items-center gap-3 text-center font-medium text-zinc-700"
                  >
                    <Image
                      src={founder.icon}
                      alt={name}
                      width={128}
                      height={128}
                      className="h-32 w-32 rounded-2xl object-contain"
                    />
                    {name}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
