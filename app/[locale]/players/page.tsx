import Header from "@/components/Header";
import SectionHeading from "@/components/SectionHeading";
import { getTranslations } from "next-intl/server";
import { getPathname } from "@/i18n/navigation";
import { Search } from "lucide-react";

import {
  getPlayerStats,
  type PlayerStatsRow,
} from "@/features/players/stats-queries";
import { Input } from "@/components/ui/input";
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeader,
  DataTableRow,
} from "@/components/data-table";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const PAGE_SIZE = 15;

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string; q?: string }>;
};

// Each whitespace-separated word must match somewhere (firstName, nick, or
// lastName), but different words can match different fields — so searching
// any single component (just the nick, just the last name, ...) works, as
// does a full "First Nick Last" query even though no single field holds it.
function filterByName(
  stats: PlayerStatsRow[],
  query: string,
): PlayerStatsRow[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return stats;
  return stats.filter((row) => {
    const fields = [row.firstName, row.nick, row.lastName].map((field) =>
      field.toLowerCase(),
    );
    return words.every((word) => fields.some((field) => field.includes(word)));
  });
}

function getPageNumbers(
  current: number,
  total: number,
): (number | "ellipsis")[] {
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b);

  const result: (number | "ellipsis")[] = [];
  let previous: number | undefined;
  for (const page of sorted) {
    if (previous !== undefined && page - previous > 1) {
      result.push("ellipsis");
    }
    result.push(page);
    previous = page;
  }
  return result;
}

export default async function PlayersPage({ params, searchParams }: Props) {
  const t = await getTranslations("players");
  const allStats = await getPlayerStats();
  const { locale } = await params;
  const { page, q } = await searchParams;

  const query = q ?? "";
  const stats = filterByName(allStats, query);

  const totalPages = Math.max(1, Math.ceil(stats.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const pageStats = stats.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const pageHref = (page: number) =>
    getPathname({
      href: {
        pathname: "/players",
        query: query ? { page, q: query } : { page },
      },
      locale,
    });
  const searchAction = getPathname({ href: "/players", locale });

  return (
    <div>
      <Header animated={false} />

      <main className="px-6 pt-28 pb-12 sm:pt-32">
        <div className="mx-auto flex max-w-3xl flex-col gap-6">
          {allStats.length > 0 && (
            <form action={searchAction} className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
              <Input
                type="search"
                name="q"
                defaultValue={query}
                placeholder={t("searchPlaceholder")}
                className="bg-white pl-8"
              />
            </form>
          )}

          {stats.length === 0 ? (
            <p className="text-center text-zinc-600">
              {allStats.length === 0 ? t("empty") : t("noResults")}
            </p>
          ) : (
            <>
              <DataTable>
                <DataTableHeader>
                  <DataTableRow>
                    <DataTableHead className="w-10">{t("rank")}</DataTableHead>
                    <DataTableHead>{t("player")}</DataTableHead>
                    <DataTableHead className="w-20 whitespace-normal">
                      {t("played")}
                    </DataTableHead>
                    <DataTableHead className="w-16 whitespace-normal">
                      {t("gold")}
                    </DataTableHead>
                    <DataTableHead className="w-16 whitespace-normal">
                      {t("silver")}
                    </DataTableHead>
                    <DataTableHead className="w-16 whitespace-normal">
                      {t("bronze")}
                    </DataTableHead>
                  </DataTableRow>
                </DataTableHeader>
                <DataTableBody>
                  {pageStats.map((row, index) => (
                    <DataTableRow key={row.playerId}>
                      <DataTableCell className="text-zinc-400">
                        {(currentPage - 1) * PAGE_SIZE + index + 1}
                      </DataTableCell>
                      <DataTableCell
                        className="max-w-40 truncate font-medium text-zinc-700 sm:max-w-xs"
                        title={row.displayName}
                      >
                        {row.displayName}
                      </DataTableCell>
                      <DataTableCell>{row.played}</DataTableCell>
                      <DataTableCell>{row.gold}</DataTableCell>
                      <DataTableCell>{row.silver}</DataTableCell>
                      <DataTableCell>{row.bronze}</DataTableCell>
                    </DataTableRow>
                  ))}
                </DataTableBody>
              </DataTable>

              {totalPages > 1 && (
                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        text={t("previousPage")}
                        href={pageHref(currentPage - 1)}
                        aria-disabled={currentPage === 1}
                        className={
                          currentPage === 1
                            ? "pointer-events-none opacity-50"
                            : undefined
                        }
                      />
                    </PaginationItem>
                    {getPageNumbers(currentPage, totalPages).map(
                      (page, index) =>
                        page === "ellipsis" ? (
                          <PaginationItem key={`ellipsis-${index}`}>
                            <PaginationEllipsis />
                          </PaginationItem>
                        ) : (
                          <PaginationItem key={page}>
                            <PaginationLink
                              href={pageHref(page)}
                              isActive={page === currentPage}
                            >
                              {page}
                            </PaginationLink>
                          </PaginationItem>
                        ),
                    )}
                    <PaginationItem>
                      <PaginationNext
                        text={t("nextPage")}
                        href={pageHref(currentPage + 1)}
                        aria-disabled={currentPage === totalPages}
                        className={
                          currentPage === totalPages
                            ? "pointer-events-none opacity-50"
                            : undefined
                        }
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
