import { useMemo, useState } from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  // ArrowUpRight,
  Edit2,
  // ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditModal } from "@/pages/admin/plan/EditModal";
import { DataTable } from "@/components/DataTable";
import { useDebounce } from "@/hooks/use-debounce";
import DeleteDialog from "@/components/DeleteDialog";
import { useQueryClient } from "@tanstack/react-query";
import type { TPlan } from "@/types/admin";
import { useDeleteApi, useGetAllApi } from "@/hooks/use-api";
import { PlanFeature } from "./PlanFeature";
import { Feature } from "./Feature";

function Plan() {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "name", desc: false },
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [values, setValues] = useState<TPlan>();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<number>();
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [openFeatureModal, setOpenFeatureModal] = useState(false);
  const [openAddFeatureModal, setOpenAddFeatureModal] = useState(false);
  const debouncedSearchQuery = useDebounce(searchQuery, 700);

  const { data: plans, isPending } = useGetAllApi(
    "/admin/plans/get-plan",
    "plans",
    {
      page: currentPage,
      pageSize,
      sortBy: sorting[0].id,
      sortOrder: sorting[0].desc ? "desc" : "asc",
      search: debouncedSearchQuery,
    }
  );

  const { mutate: deletePlan } = useDeleteApi("/admin/plans/delete-plan", {
    onSuccess: (data) => {
      alert(data?.data.message || "Plan Deleted Successfully!");
      queryClient.invalidateQueries({
        queryKey: ["plans"],
      });
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed To Delete Plan!");
    },
  });

  const handleFeatures = (plan: TPlan) => {
    setValues(plan);
    setOpenFeatureModal(true);
  };

  const columns: ColumnDef<TPlan>[] = [
    {
      id: "serial",
      header: () => (
        <span className="font-semibold text-base whitespace-nowrap">S No.</span>
      ),
      cell: ({ row }) => (currentPage - 1) * pageSize + row.index + 1,
      size: 50,
    },
    {
      accessorKey: "name",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Name
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
    },
    {
      accessorKey: "code",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Code
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
    },
    {
      accessorKey: "description",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Description
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
    },
    {
      accessorKey: "currency",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Currency
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
    },
    // {
    //   accessorKey: "unitAmount",
    //   header: ({ column }) => (
    //     <div className="flex justify-end">
    //       <Button
    //         className="-mr-4 font-semibold text-base"
    //         variant="ghost"
    //         onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
    //       >
    //         Amount
    //         {sorting[0]?.id === column.id &&
    //           (column.getIsSorted() === "asc" ? (
    //             <ArrowUp className="h-4 w-4" />
    //           ) : (
    //             <ArrowDown className="h-4 w-4" />
    //           ))}
    //       </Button>
    //     </div>
    //   ),
    //   cell: ({ row }) => (
    //     <span className="block text-right">{row.original.unitAmount}</span>
    //   ),
    // },

    {
      id: "billingIntervals",
      header: () => (
        <div className="text-center font-semibold text-base">
          Billing
        </div>
      ),
      cell: ({ row }) => {
        const intervals = row.original.billingIntervals;

        if (!intervals || intervals.length === 0) {
          return <span className="text-center block text-muted-foreground">—</span>;
        }

        return (
          <div className="space-y-1">
            {/* Headings */}
            <div className="flex justify-between text-xs font-semibold text-muted-foreground border-b pb-1">
              <span>Interval</span>
              <span>Amount</span>
            </div>

            {/* Values */}
            {Array.isArray(intervals) && intervals.map((item: any, index: number) => (
              <div
                key={index}
                className="flex justify-between text-sm"
              >
                <span className="text-[12px] ">{item.interval.charAt(0).toUpperCase() + item.interval.slice(1).toLowerCase()}</span>
                <span className="text-[12px]">{item.formattedPrice}</span>
              </div>
            ))}
          </div>
        );
      },
    },

    {
      accessorKey: "trialPeriodDays",
      header: ({ column }) => (
        <div
          className="flex flex-col justify-end rounded hover:bg-white hover:text-black items-center"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <Button
            className="-mr-4 font-semibold text-base p-0 hover:bg-transparent"
            variant="ghost"
          >
            Trail Period
            {sorting[0]?.id === column.id &&
              (column.getIsSorted() === "asc" ? (
                <ArrowUp className="h-4 w-4" />
              ) : (
                <ArrowDown className="h-4 w-4" />
              ))}
          </Button>
          <span className="block text-center">(in days)</span>
        </div>
      ),
      cell: ({ row }) => (
        <span className="text-right block">{row.original.trialPeriodDays}</span>
      ),
    },

    {
      accessorKey: "features",
      header: () => (
        <div className="flex justify-center">
          <span className="font-semibold text-base">Features</span>
        </div>
      ),
      cell: ({ row }) => (
        <div className="flex justify-center gap-2">
          <p>{row.original?.features?.length}</p>
          <p
            className={`${row.original?.features?.length ? "text-blue-400 underline cursor-pointer" : ""}`}
            onClick={() => {
              if (row.original?.features?.length) {
                handleFeatures(row.original);
              }
            }}
          >
            View
          </p>
        </div>
      ),
    },

    {
      accessorKey: "isActive",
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
      cell: ({ row }) => (row.original.isActive ? "Active" : "Inactive"), // Format status text
    },
    {
      id: "actions",
      header: () => (
        <span className="font-semibold text-base flex justify-end mr-9">
          Actions
        </span>
      ),
      cell: ({ row }) => (
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleEdit(row.original)}
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setRecordToDelete(Number(row.original.id));
              setIsDeleteDialogOpen(true);
            }}
          >
            <Trash2 color="red" className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setValues(row.original);
              setOpenAddFeatureModal(true);
            }}
          >
            <Sparkles color="green" className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const handleEdit = (values: TPlan) => {
    setValues(values);
    setIsAdding(false);
    setOpenModal(true);
  };

  const handleDelete = async () => {
    if (recordToDelete) {
      deletePlan(recordToDelete);
      setIsDeleteDialogOpen(false);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= (plans?.data?.pages || 0)) {
      setCurrentPage(page);
    }
  };

  useMemo(() => {
    if (plans && plans?.data?.pages < currentPage) {
      setCurrentPage(1);
    }
  }, [plans, currentPage]);

  return (
    <div className=" p-1">
      <h1 className="text-center text-2xl mb-1 bg-primary text-white rounded-lg">
        Plan Master
      </h1>
      <DataTable
        columns={columns}
        isLoading={isPending}
        data={plans?.data?.records || []}
        pageSize={pageSize}
        totalPages={plans?.data?.pages || 0}
        currentPage={currentPage}
        onSearch={setSearchQuery}
        onPageChange={handlePageChange}
        sorting={sorting}
        setSorting={setSorting}
        setIsAdding={setIsAdding}
        setOpenModal={setOpenModal}
      />
      <EditModal
        values={values}
        openModal={openModal}
        setOpenModal={setOpenModal}
        currentPage={currentPage}
        isAdding={isAdding}
      />
      <PlanFeature
        openModal={openAddFeatureModal}
        setOpenModal={setOpenAddFeatureModal}
        values={values}
      />
      <Feature
        openModal={openFeatureModal}
        setOpenModal={setOpenFeatureModal}
        values={values}
      />
        <DeleteDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default Plan;
