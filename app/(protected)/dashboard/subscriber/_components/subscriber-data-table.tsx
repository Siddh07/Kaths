"use client";
import React from "react";
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LoaderCircle, MoreHorizontal } from "lucide-react";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const DeleteAlertDialog = dynamic(
  () => import("@/components/common/delete-alert-dialog"),
  { ssr: false }
);

import { Subscriber } from "@/lib/db/schema";
import { useSubscriberActions } from "@/hooks/useSubscriberHandler";
import { formatTimestamp } from "@/utils/format-timestamp";
import DashBoardPageHeader from "@/components/page-deader";
import { CaretSortIcon } from "@radix-ui/react-icons";

interface SubscriberDataTableProps {
  subscribers: Subscriber[];
}

export default function SubscriberDataTable({
  subscribers,
}: SubscriberDataTableProps) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({
      // Hide some columns by default on smaller screens
      updated_at: false,
    });
  const [rowSelection, setRowSelection] = React.useState({});
  const { deletingId, isDeleting, handleSubscriberDelete } =
    useSubscriberActions();

  const columns: ColumnDef<Subscriber>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },

    {
      accessorKey: "mail",
      header: ({ column }) => {
        return (
          <p className="flex gap-1 items-center "
           
          >
            Email
            <CaretSortIcon className="ml-2 h-4 w-4 cursor-pointer"  onClick={() => column.toggleSorting(column.getIsSorted() === "asc")} />
          </p>
        );
      },
      cell: ({ row }) => (
        <div className="whitespace-nowrap text-sm">{row.getValue("mail")}</div>
      ),
    },
    {
      accessorKey: "created_at",
      header: ({ column }) => {
        return (
          <Button
            size={"sm"}
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Created
            {/* <CaretSortIcon className="ml-2 h-4 w-4" /> */}
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="whitespace-nowrap text-sm">
          {formatTimestamp(row.getValue("created_at"))}
        </div>
      ),
    },

    {
      accessorKey: "updated_at",
      header: ({ column }) => {
        return (
          <Button
            size={"sm"}
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Updated
            {/* <CaretSortIcon className="ml-2 h-4 w-4" /> */}
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="whitespace-nowrap text-sm">
          {formatTimestamp(row.getValue("updated_at"))}
        </div>
      ),
    },

    {
      id: "actions",
      header: "Actions",
      enableHiding: false,
      cell: ({ row }) => {
        const item = row.original;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button size={"sm"} variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                {deletingId === item.id ? (
                  <LoaderCircle size={16} className="animate-spin" />
                ) : (
                  <MoreHorizontal size={16} />
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>

              <Suspense
                fallback={<LoaderCircle size={16} className="animate-spin" />}
              ></Suspense>

              <Suspense
                fallback={<LoaderCircle size={16} className="animate-spin" />}
              >
                <DeleteAlertDialog
                  title="Delete Subscriber?"
                  isPending={isDeleting}
                  onConfirm={() => handleSubscriberDelete(item.id)}
                />
              </Suspense>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data: subscribers,
    columns,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
    initialState: {
      pagination: {
        pageSize: 10,
      },
      sorting: [
        {
          id: "created_at",
          desc: true, // Show newest subscribers first
        },
      ],
    },
  });

  return (
    <div className="w-full">
      <DashBoardPageHeader title="Subscribers" />
      <div className="flex items-center justify-between py-4 gap-4">
        <div className="flex items-center gap-4">
         
          <Input
            placeholder="Filter by email..."
            value={(table.getColumn("email")?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn("email")?.setFilterValue(event.target.value)
            }
            className="max-w-sm placeholder:text-gray-400"
          />
        </div>

        <DropdownMenu>
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <DropdownMenuTrigger asChild>
                <Button size={"sm"} variant="outline" className="ml-auto">
                  Columns
                  {/* <ChevronDownIcon className="ml-2 h-4 w-4" /> */}
                </Button>
              </DropdownMenuTrigger>
            </div>
          </div>

          <DropdownMenuContent align="end">
            {table
              .getAllColumns()
              .filter((column) => column.getCanHide())
              .map((column) => {
                return (
                  <DropdownMenuCheckboxItem
                    key={column.id}
                    className="capitalize"
                    checked={column.getIsVisible()}
                    onCheckedChange={(value) =>
                      column.toggleVisibility(!!value)
                    }
                  >
                    {column.id.replace(/_/g, " ")}
                  </DropdownMenuCheckboxItem>
                );
              })}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow className="whitespace-nowrap" key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No subscribers found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            size={"sm"}
            variant="outline"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
          >
            Previous
          </Button>
          <Button
            size={"sm"}
            variant="outline"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
