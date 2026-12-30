import { DataTable } from "@/components/DataTable";
import { useMemo, useState } from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ChevronDownIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";
import { useGetAllApi } from "@/hooks/use-api";
import { useDebounce } from "@/hooks/use-debounce";
import type { TLoginLog } from "@/types/admin";
import { type DateRange } from "react-day-picker";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

function LoginLog() {
  const [open, setOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "loginTime", desc: true },
  ]);
  const pageSize = 10;
  const [date, setDate] = useState<DateRange | undefined>();
  const debouncedSearchQuery = useDebounce(searchQuery, 700);

  const { data: logins, isPending } = useGetAllApi("/reports/login", "logins", {
    page: currentPage,
    pageSize,
    sortBy: sorting[0].id,
    sortOrder: sorting[0].desc ? "desc" : "asc",
    search: debouncedSearchQuery,
    startDate: date?.from ? format(date?.from, "yyyy-MM-dd") : "",
    endDate: date?.to ? format(date?.to, "yyyy-MM-dd") : "",
  });

  const columns: ColumnDef<TLoginLog>[] = [
    {
      id: "serial",
      header: () => <span className="font-semibold text-base">S No.</span>,
      cell: ({ row }) => (currentPage - 1) * pageSize + row.index + 1,
      size: 40,
    },
    {
      accessorKey: "firstName",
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
          <p>
            {row.original.firstName} {row.original.lastName}
          </p>
        </div>
      ),
      size: 100,
    },
    {
      accessorKey: "loginTime",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Login Time
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      cell: ({ row }) => (
        <span>{format(row.original.loginTime, "dd/MM/YYY hh:mm a")}</span>
      ),
      size: 100,
    },
    {
      accessorKey: "ipAddress",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          IP Address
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
      accessorKey: "userAgent",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          User Agent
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
      accessorKey: "duration",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Duration
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      cell: ({ row }) => <span>{row.original.duration / 3600}</span>,
      size: 100,
    },
    {
      accessorKey: "status",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Status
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
          <p>{row.original.status}</p>
          <p>
            {row.original.failureReason
              ? `Reason: ${row.original.failureReason}`
              : ""}
          </p>
        </div>
      ),
      size: 100,
    },
  ];

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= (logins?.data?.pages || 0)) {
      setCurrentPage(page);
    }
  };

  useMemo(() => {
    if (logins && logins?.data?.pages < currentPage) {
      setCurrentPage(1);
    }
  }, [logins, currentPage]);

  return (
    <div className=" p-1">
      <h1 className="text-center text-2xl mb-1 bg-primary text-white rounded-lg">
        Login Report
      </h1>
      <DataTable
        columns={columns}
        isLoading={isPending}
        data={logins?.data?.records || []}
        pageSize={pageSize}
        totalPages={logins?.data?.pages || 0}
        currentPage={currentPage}
        onSearch={setSearchQuery}
        onPageChange={handlePageChange}
        sorting={sorting}
        setSorting={setSorting}
        setIsAdding={() => false}
        setOpenModal={() => false}
        showAddBtn={false}
      >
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

export default LoginLog;
