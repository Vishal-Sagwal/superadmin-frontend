import { DataTable } from "@/components/DataTable";
import { useMemo, useState } from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { useGetAllApi } from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-debounce";
import type { THistoryLog } from "@/types/admin";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { type DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function HistoryLog() {
  const [open, setOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "updatedAt", desc: true },
  ]);
  const pageSize = 10;
  const [mode, setMode] = useState<string>("");
  const [date, setDate] = useState<DateRange | undefined>();
  const debouncedSearchQuery = useDebounce(searchQuery, 700);

  const { data: histories, isPending } = useGetAllApi(
    "/admin/users/history-report",
    "histories",
    {
      page: currentPage,
      pageSize,
      sortBy: sorting[0].id,
      sortOrder: sorting[0].desc ? "desc" : "asc",
      search: debouncedSearchQuery,
      type: mode,
      startDate: date?.from ? format(date?.from, "yyyy-MM-dd") : "",
      endDate: date?.to ? format(date?.to, "yyyy-MM-dd") : "",
    }
  );

  const columns: ColumnDef<THistoryLog>[] = [
    {
      id: "serial",
      header: () => <span className="font-semibold text-base">S No.</span>,
      cell: ({ row }) => (currentPage - 1) * pageSize + row.index + 1,
      size: 40,
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <Button
          className=" font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          User ID
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      cell: ({ row }) => (
        <div className="flex flex-col items-center justify-center">
          <p>{row.original.email}</p>
          <p>{row.original.name}</p>
        </div>
      ),
      size: 100,
    },
    {
      accessorKey: "type",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Mode
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      size: 100,
    },
    {
      accessorKey: "program",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Program
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      size: 100,
    },

    {
      accessorKey: "oldRecord",
      header: () => <span className="font-semibold text-base">Old Record</span>,
      cell: ({ row }) => (
        <div className="whitespace-pre-wrap max-w-xs overflow-hidden text-ellipsis">
          {JSON.stringify(row.original.oldRecord, null, 2)}
        </div>
      ),
      size: 100,
    },
    {
      accessorKey: "newRecord",
      header: () => <span className="font-semibold text-base">New Record</span>,
      cell: ({ row }) => (
        <div className="whitespace-pre-wrap max-w-xs overflow-hidden text-ellipsis">
          {JSON.stringify(row.original.newRecord, null, 2) === "{}"
            ? "-"
            : JSON.stringify(row.original.newRecord, null, 2)}
        </div>
      ),
      size: 100,
    },
    {
      accessorKey: "updatedAt",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Updated At
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      cell: ({ row }) => (
        <span>{format(row.original.updatedAt, "dd/MM/YYY hh:mm a")}</span>
      ),
      size: 100,
    },
  ];

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= (histories?.data?.pages || 0)) {
      setCurrentPage(page);
    }
  };

  useMemo(() => {
    if (histories && histories?.data?.pages < currentPage) {
      setCurrentPage(1);
    }
  }, [histories, currentPage]);

  return (
    <div className=" p-1">
      <h1 className="text-center text-2xl mb-1 bg-primary text-white rounded-lg">
        History Report
      </h1>
      <DataTable
        columns={columns}
        isLoading={isPending}
        data={histories?.data?.records || []}
        pageSize={pageSize}
        totalPages={histories?.data?.pages || 0}
        currentPage={currentPage}
        onSearch={setSearchQuery}
        onPageChange={handlePageChange}
        sorting={sorting}
        setSorting={setSorting}
        setIsAdding={() => false}
        setOpenModal={() => false}
        showAddBtn={false}
      >
        <Select
          onValueChange={(value) => setMode(value === "0" ? "" : value)}
          value={mode === "0" ? "" : mode}
        >
          <SelectTrigger className="w-[100px]">
            <SelectValue placeholder="Mode" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Modes</SelectLabel>
              <SelectItem value="0" className="text-red-500 focus:text-red-500">
                Clear Filter
              </SelectItem>
              <SelectItem value="EDIT">Edit</SelectItem>
              <SelectItem value="DELETE">Delete</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <div className="flex flex-col gap-3">
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                id="date"
                className="w-48 justify-between font-normal"
              >
                {date?.from
                  ? `${date.from.toLocaleDateString()} - ${date.to?.toLocaleDateString()}`
                  : "Select date range"}

                <ChevronDownIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              className="w-auto overflow-hidden p-0 mr-2"
              align="start"
            >
              <p
                className="text-center text-red-500 py-1 cursor-pointer select-none"
                onClick={() => setDate(undefined)}
              >
                Clear
              </p>
              <Calendar
                mode="range"
                defaultMonth={date?.from}
                selected={date}
                onSelect={setDate}
                numberOfMonths={2}
                captionLayout="dropdown"
                className="rounded-lg border shadow-sm"
                disabled={(date) => date > new Date()}
              />
            </PopoverContent>
          </Popover>
        </div>
      </DataTable>
    </div>
  );
}

export default HistoryLog;
