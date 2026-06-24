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
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LoaderCircle, MoreHorizontal } from "lucide-react";
import { Suspense } from "react";
import { CaretSortIcon, ChevronDownIcon } from "@radix-ui/react-icons";

import { formatTimestamp } from "@/utils/format-timestamp";
import DeleteAlertDialog from "@/components/common/delete-alert-dialog";
import { Book } from "@/lib/db/schema";
import BookViewSheet from "./book-view-sheet";
import { deleteBooking } from "@/actions/booking";
import { toast } from "@/hooks/use-toast";
import DashBoardPageHeader from "@/components/page-deader";

interface BookDataTableProps {
  books: Book[];
}

export default function BookDataTable({ books }: BookDataTableProps) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>([]);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});
  const [deletingId, setDeletingId] = React.useState<string | null>(null);

  const isDeleting = deletingId !== null;

  const handleBookDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const response = await deleteBooking(id);
      if (response.error) {
        toast({
          title: "Error",
          description: response.msg,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Success",
          description: "Booking deleted successfully",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete booking",
        variant: "destructive",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const columns: ColumnDef<Book>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => <Checkbox checked={row.getIsSelected()} onCheckedChange={(value) => row.toggleSelected(!!value)} aria-label="Select row" />,
      enableSorting: false,
      enableHiding: false,
    },

    {
      accessorKey: "full_name",
      header: ({ column }) => {
        return (
          <Button size={"sm"} variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}>
            Full Name
            <CaretSortIcon className="ml-2 h-4 w-4" />
          </Button>
        );
      },
    },

    {
      accessorKey: "email_address",
      header: "Email Address",
      cell: ({ row }) => <div className=" whitespace-nowrap">{row.getValue("email_address")}</div>,
    },

    {
      accessorKey: "phone_number",
      header: "Phone Number",
      cell: ({ row }) => <div className=" whitespace-nowrap">{row.getValue("phone_number")}</div>,
    },
   

    {
      accessorKey: "created_at",
      header: "Applied Date",
      cell: ({ row }) => <div className=" whitespace-nowrap">{formatTimestamp(row.getValue("created_at"))}</div>,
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
                {deletingId === item.id ? <LoaderCircle size={16} className="animate-spin" /> : <MoreHorizontal size={16} />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>

              <Suspense fallback={<LoaderCircle size={16} className="animate-spin" />}>
                <BookViewSheet id={item.id} />
              </Suspense>

              <Suspense fallback={<LoaderCircle size={16} className="animate-spin" />}>
                <DeleteAlertDialog title="Delete Inquiry?" isPending={isDeleting} onConfirm={() => handleBookDelete(item.id)} />
              </Suspense>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data: books,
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
    },
  });

  return (
    <div className="w-full">
      <DashBoardPageHeader title="Booking" />

      <div className="flex items-center justify-between py-4 gap-4">
        <Input
          placeholder="Filter by full name..."
          value={(table.getColumn("full_name")?.getFilterValue() as string) ?? ""}
          onChange={(event) => table.getColumn("full_name")?.setFilterValue(event.target.value)}
          className="max-w-sm"
        />
        <DropdownMenu>
          <div className=" flex items-center gap-4">
            <div className="hidden md:block">
              <DropdownMenuTrigger asChild>
                <Button size={"sm"} variant="outline" className="ml-auto">
                  Columns <ChevronDownIcon className="ml-2 h-4 w-4" />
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
                  <DropdownMenuCheckboxItem key={column.id} className="capitalize" checked={column.getIsVisible()} onCheckedChange={(value) => column.toggleVisibility(!!value)}>
                    {column.id}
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
              <TableRow className=" whitespace-nowrap" key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return <TableHead key={header.id}>{header.isPlaceholder ? null : flexRender(header.column.columnDef.header, header.getContext())}</TableHead>;
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id} data-state={row.getIsSelected() && "selected"}>
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>{flexRender(cell.column.columnDef.cell, cell.getContext())}</TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredSelectedRowModel().rows.length} of {table.getFilteredRowModel().rows.length} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button size={"sm"} variant="outline" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
            Previous
          </Button>
          <Button size={"sm"} variant="outline" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}