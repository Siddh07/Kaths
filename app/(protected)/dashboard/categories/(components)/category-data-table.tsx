"use client";
import React, { useState, useTransition } from "react";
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
import { toast } from "sonner";
import { Loader, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import CategoryCreateSheet from "./category-create-sheet";
import { deleteCategory } from "@/actions/category";
import { truncateText } from "@/lib/truncateText";
import moment from "moment";
import Link from "next/link";
import { CaretSortIcon, ChevronDownIcon } from "@radix-ui/react-icons";
import DeleteAlertDialog from "@/components/common/delete-alert-dialog";
import CategoryEditSheet from "./category-edit-sheet";
import DashBoardPageHeader from "@/components/page-deader";

interface ICategoryDataTableProps {
  categories: any[];
}

export default function CategoryDataTable({
  categories,
}: ICategoryDataTableProps) {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState({});

  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const categoryDeleteHandler = async (id: string) => {
    startTransition(async () => {
      setDeletingId(id);

      const results = await deleteCategory(id);
      if (results.error) {
        toast.error(results.error);
      }
      toast.success(results.msg);
      setDeletingId(null);
    });
  };

  const columns: ColumnDef<any>[] = [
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
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <p className="flex gap-1 items-center" 
          >
            Category name
            <CaretSortIcon className="ml-2 h-4 w-4 cursor-pointer" onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}/>
          </p>
        );
      },

      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex items-center gap-1 ml-2 whitespace-nowrap">
            <Avatar className="bg-gray-100 dark:bg-neutral-900 border  h-6 w-6 object-scale-down ">
              <AvatarImage src={item.thumbnail} alt="category-image" />
              <AvatarFallback className=""></AvatarFallback>
            </Avatar>

            {truncateText(item.name, 30)}
          </div>
        );
      },
    },

    {
      accessorKey: "hierarchy",
      header: ({ column }) => {
        return (
          <p className="flex gap-1 items-center">
            Category Hierarchy
            <CaretSortIcon
              className="ml-2 h-4 w-4 cursor-pointer"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            />
          </p>
        );
      },

      cell: ({ row }) => {
        const item = row.original;
        return (
          <div className="flex items-center gap-1 ml-2 whitespace-nowrap">
            {truncateText(item.hierarchy, 30)}
          </div>
        );
      },
    },

    {
      accessorKey: "created_at",
      header: "Created date",
      cell: ({ row }) => (
        <div className=" whitespace-nowrap">
          {moment(row.getValue("created_at")).format("MMM Do YYYY")}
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
                  <Loader size={16} className="animate-spin" />
                ) : (
                  <MoreHorizontal size={16} />
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-white">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>

              <CategoryEditSheet id={item.id} />

              <DeleteAlertDialog
                title="Delete category?"
                isPending={isPending}
                onConfirm={() => categoryDeleteHandler(item.id)}
              />
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const table = useReactTable({
    data: categories,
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
    <>
      <div className="w-full">
        <DashBoardPageHeader title="Categories" />

        <div className="flex items-center justify-between py-4 gap-4">
          <Input
            placeholder="Filter by  name..."
            value={(table.getColumn("name")?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn("name")?.setFilterValue(event.target.value)
            }
            className="max-w-sm placeholder:text-gray-400"
          />
          <DropdownMenu>
            <div className=" flex items-center gap-4">
              <CategoryCreateSheet />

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
                    <DropdownMenuCheckboxItem
                      key={column.id}
                      className="capitalize"
                      checked={column.getIsVisible()}
                      onCheckedChange={(value) =>
                        column.toggleVisibility(!!value)
                      }
                    >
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
                    No results.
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
    </>
  );
}
