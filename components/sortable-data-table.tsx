"use client";

import { useState } from "react";
import {
  type Column,
  type ColumnDef,
  type FilterFn,
  type SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Search,
} from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
} from "@/components/ui/pagination";

// Lets columns carry their own header/cell width classes (e.g. narrow numeric
// columns) without the generic table needing to know about specific columns.
declare module "@tanstack/react-table" {
  interface ColumnMeta<TData, TValue> {
    headerClassName?: string;
    cellClassName?: string;
  }
}

export function SortableHeader<TData>({
  label,
  column,
}: {
  label: string;
  column: Column<TData, unknown>;
}) {
  const sorted = column.getIsSorted();
  return (
    <Button
      variant="ghost"
      size="sm"
      className="-ml-2.5 h-auto gap-1 px-2.5 py-1 font-medium"
      onClick={() => column.toggleSorting(sorted === "asc")}
    >
      {label}
      {sorted === "asc" ? (
        <ArrowUp className="size-3.5" />
      ) : sorted === "desc" ? (
        <ArrowDown className="size-3.5" />
      ) : (
        <ArrowUpDown className="size-3.5 text-zinc-400" />
      )}
    </Button>
  );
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

type SortableDataTableProps<TData> = {
  columns: ColumnDef<TData>[];
  data: TData[];
  initialSorting?: SortingState;
  globalFilterFn?: FilterFn<TData>;
  enableSearch?: boolean;
  searchPlaceholder?: string;
  emptyMessage: string;
  noResultsMessage?: string;
  pageSize?: number;
  // When set, renders a leading non-sortable column showing each row's
  // position in the current sorted/filtered/paginated order (1-based).
  rowNumberLabel?: string;
  previousPageLabel?: string;
  nextPageLabel?: string;
  resetLabel?: string;
  onRowClick?: (row: TData) => void;
};

function isSameSorting(a: SortingState, b: SortingState): boolean {
  return (
    a.length === b.length &&
    a.every((sort, index) => {
      const other = b[index];
      return sort.id === other.id && sort.desc === other.desc;
    })
  );
}

export function SortableDataTable<TData>({
  columns,
  data,
  initialSorting = [],
  globalFilterFn,
  enableSearch = true,
  searchPlaceholder,
  emptyMessage,
  noResultsMessage = "No results.",
  pageSize = 15,
  rowNumberLabel,
  previousPageLabel,
  nextPageLabel,
  resetLabel,
  onRowClick,
}: SortableDataTableProps<TData>) {
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState<SortingState>(initialSorting);
  const isDirty =
    globalFilter !== "" || !isSameSorting(sorting, initialSorting);
  const handleReset = () => {
    setGlobalFilter("");
    setSorting(initialSorting);
  };

  const table = useReactTable({
    data,
    columns,
    state: { sorting, globalFilter },
    onSortingChange: setSorting,
    onGlobalFilterChange: setGlobalFilter,
    ...(globalFilterFn ? { globalFilterFn } : {}),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize } },
  });

  const rows = table.getRowModel().rows;
  const { pageIndex } = table.getState().pagination;
  const pageCount = table.getPageCount();

  if (data.length === 0) {
    return <p className="text-center text-zinc-600">{emptyMessage}</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      {enableSearch && (
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-zinc-400" />
            <Input
              type="search"
              value={globalFilter}
              onChange={(event) => setGlobalFilter(event.target.value)}
              placeholder={searchPlaceholder}
              className="bg-white pl-8"
            />
          </div>
          {resetLabel && (
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={!isDirty}
            >
              <RotateCcw />
              <span className="hidden sm:block">{resetLabel}</span>
            </Button>
          )}
        </div>
      )}

      {rows.length === 0 ? (
        <p className="text-center text-zinc-600">{noResultsMessage}</p>
      ) : (
        <>
          <DataTable>
            <DataTableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <DataTableRow key={headerGroup.id}>
                  {rowNumberLabel !== undefined && (
                    <DataTableHead className="w-10">
                      {rowNumberLabel}
                    </DataTableHead>
                  )}
                  {headerGroup.headers.map((header) => (
                    <DataTableHead
                      key={header.id}
                      className={header.column.columnDef.meta?.headerClassName}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </DataTableHead>
                  ))}
                </DataTableRow>
              ))}
            </DataTableHeader>
            <DataTableBody>
              {rows.map((row, index) => (
                <DataTableRow
                  key={row.id}
                  onClick={onRowClick ? () => onRowClick(row.original) : undefined}
                  className={onRowClick ? "cursor-pointer" : undefined}
                >
                  {rowNumberLabel !== undefined && (
                    <DataTableCell className="text-zinc-400">
                      {pageIndex * pageSize + index + 1}
                    </DataTableCell>
                  )}
                  {row.getVisibleCells().map((cell) => (
                    <DataTableCell
                      key={cell.id}
                      className={cell.column.columnDef.meta?.cellClassName}
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </DataTableCell>
                  ))}
                </DataTableRow>
              ))}
            </DataTableBody>
          </DataTable>

          {pageCount > 1 && (
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <Button
                    variant="ghost"
                    size="default"
                    className="pl-1.5! hover:border-border"
                    onClick={() => table.previousPage()}
                    disabled={!table.getCanPreviousPage()}
                  >
                    <ChevronLeft />
                    {previousPageLabel && (
                      <span className="hidden sm:block">
                        {previousPageLabel}
                      </span>
                    )}
                  </Button>
                </PaginationItem>
                {getPageNumbers(pageIndex + 1, pageCount).map((page, index) =>
                  page === "ellipsis" ? (
                    <PaginationItem key={`ellipsis-${index}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  ) : (
                    <PaginationItem key={page}>
                      <Button
                        variant={page === pageIndex + 1 ? "outline" : "ghost"}
                        size="icon"
                        className="hover:border-border"
                        aria-current={
                          page === pageIndex + 1 ? "page" : undefined
                        }
                        onClick={() => table.setPageIndex(page - 1)}
                      >
                        {page}
                      </Button>
                    </PaginationItem>
                  ),
                )}
                <PaginationItem>
                  <Button
                    variant="ghost"
                    size="default"
                    className="pr-1.5! hover:border-border"
                    onClick={() => table.nextPage()}
                    disabled={!table.getCanNextPage()}
                  >
                    {nextPageLabel && (
                      <span className="hidden sm:block">{nextPageLabel}</span>
                    )}
                    <ChevronRight />
                  </Button>
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          )}
        </>
      )}
    </div>
  );
}
