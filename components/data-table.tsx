import * as React from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

function DataTable({
  className,
  ...props
}: React.ComponentProps<typeof Table>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-background">
      <Table className={cn("text-sm", className)} {...props} />
    </div>
  );
}

function DataTableHeader({
  className,
  ...props
}: React.ComponentProps<typeof TableHeader>) {
  return (
    <TableHeader
      className={cn(
        "[&_tr]:border-b [&_tr]:border-border [&_tr]:bg-muted/50 [&_tr]:hover:bg-muted/50",
        className,
      )}
      {...props}
    />
  );
}

function DataTableRow({
  className,
  ...props
}: React.ComponentProps<typeof TableRow>) {
  return (
    <TableRow
      className={cn(
        "border-b border-border last:border-0 hover:bg-orange-100",
        className,
      )}
      {...props}
    />
  );
}

function DataTableHead({
  className,
  ...props
}: React.ComponentProps<typeof TableHead>) {
  return (
    <TableHead
      className={cn("h-auto px-4 py-2 font-medium", className)}
      {...props}
    />
  );
}

function DataTableCell({
  className,
  ...props
}: React.ComponentProps<typeof TableCell>) {
  return <TableCell className={cn("px-4 py-2", className)} {...props} />;
}

export {
  DataTable,
  DataTableHeader,
  TableBody as DataTableBody,
  DataTableRow,
  DataTableHead,
  DataTableCell,
};
