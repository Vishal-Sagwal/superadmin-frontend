import {
  type ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  type SortingState,
  useReactTable,
  type ColumnFiltersState,
  type OnChangeFn,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

import { type ReactNode, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Search } from "lucide-react";

import loader from "@/assets/loading.svg";

/* ---------------------------------------------
   🔹 Utility: Strip HTML tags from string
---------------------------------------------- */
const stripHtml = (html: string) => {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, "").trim();
};

/* ---------------------------------------------
   🔹 Props
---------------------------------------------- */
interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  pageSize: number;
  isLoading: boolean;
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  onSearch: (search: string) => void;
  sorting: SortingState;
  setSorting: OnChangeFn<SortingState>;
  setIsAdding: (isAdding: boolean) => void;
  setOpenModal: (open: boolean) => void;
  showAddBtn?: boolean;
  children?: ReactNode;
}

/* ---------------------------------------------
   🔹 DataTable Component
---------------------------------------------- */
export function DataTable<TData, TValue>({
  columns,
  data,
  pageSize,
  isLoading,
  totalPages,
  currentPage,
  onPageChange,
  onSearch,
  sorting,
  setSorting,
  setIsAdding,
  setOpenModal,
  showAddBtn = true,
  children,
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    manualSorting: true,
    state: {
      sorting,
      columnFilters,
      pagination: {
        pageIndex: 0,
        pageSize,
      },
    },
  });

  return (
    <Card className="drop-shadow-lg px-4">
      {/* 🔹 Top Bar */}
      <div className="flex items-center justify-end py-1 *:ml-4">
        {children}

        {/* 🔹 Search */}
        <div className="relative">
          <Label htmlFor="search" className="sr-only">
            Search
          </Label>
          <Input
            id="search"
            placeholder="Type to search..."
            className="h-9 pl-7"
            onChange={(e) => onSearch(e.target.value)}
          />
          <Search className="pointer-events-none absolute left-2 top-1/2 size-4 -translate-y-1/2 opacity-50" />
        </div>

        {/* 🔹 Add Button */}
        {showAddBtn && (
          <Button
            className="font-semibold flex items-center"
            onClick={() => {
              setIsAdding(true);
              setOpenModal(true);
            }}
          >
            <Plus size={18} className="mr-1" />
            Add
          </Button>
        )}
      </div>

      {/* 🔹 Table Wrapper */}
      <div className="rounded-md border">
        {isLoading ? (
          <div className="flex justify-center items-center h-24">
            <img src={loader} alt="Loading..." />
          </div>
        ) : (
          <>
            <ScrollArea
              className="*:data-radix-scroll-area-viewport:max-h-[calc(100vh-275px)]
    *:data-radix-scroll-area-viewport:min-h-[calc(100vh-275px)] rounded-md border"
            >
              <Table className="bg-white">
                {/* 🔹 Header */}
                <TableHeader className="bg-[#f8f9fa] sticky top-0 z-10">
                  {table.getHeaderGroups().map((headerGroup) => (
                    <TableRow key={headerGroup.id}>
                      {headerGroup.headers.map((header) => (
                        <TableHead
                          key={header.id}
                          style={{
                            minWidth: header.column.columnDef.size,
                            maxWidth: header.column.columnDef.size,
                          }}
                        >
                          {header.isPlaceholder
                            ? null
                            : flexRender(
                                header.column.columnDef.header,
                                header.getContext()
                              )}
                        </TableHead>
                      ))}
                    </TableRow>
                  ))}
                </TableHeader>

                {/* 🔹 Body */}
                <TableBody>
                  {table.getRowModel().rows.length ? (
                    table.getRowModel().rows.map((row) => (
                      <TableRow key={row.id}>
                        {row.getVisibleCells().map((cell) => {
                          const value = cell.getValue();

                          return (
                            <TableCell key={cell.id} className="py-[0.1rem]">
                              {/* 🔥 HTML → TEXT FIX */}
                              {typeof value === "string" && value.includes("<")
                                ? stripHtml(value)
                                : flexRender(
                                    cell.column.columnDef.cell,
                                    cell.getContext()
                                  )}
                            </TableCell>
                          );
                        })}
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

              <ScrollBar orientation="horizontal" />
            </ScrollArea>

            {/* 🔹 Pagination */}
            <div className="flex items-center justify-center space-x-2 py-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage <= 1}
              >
                <ChevronLeft /> Previous
              </Button>

              <span className="text-sm font-medium">
                Page {currentPage} of {totalPages}
              </span>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage >= totalPages}
              >
                Next <ChevronRight />
              </Button>
            </div>
          </>
        )}
      </div>
    </Card>
  );
}
