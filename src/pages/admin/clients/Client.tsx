// ClientInfo.tsx
import { useMemo, useState } from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  Edit2,
  Trash2,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ClientEditModal } from "./EditModal";
import { useDebounce } from "@/hooks/use-debounce";
import DeleteDialog from "@/components/DeleteDialog";
import { useQueryClient } from "@tanstack/react-query";
import { useDeleteApi, useGetAllApi } from "@/hooks/use-api";
import type { TClient } from "@/types/admin";
import { DataTable2, formatDate } from "@/components/DataTable2";

interface ClientInfoProps {
  userType: "clients" | "admins";
  setUserType: (type: "clients" | "admins") => void;
}

interface FilterState {
  paymentDone?: boolean;
  isActive?: boolean;
  planId?: number;
  expiryFilter?: string;
  expiryStartDate?: string;
  expiryEndDate?: string;
}

function ClientInfo({ userType, setUserType }: ClientInfoProps) {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "name", desc: false },
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [values, setValues] = useState<TClient>();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<number>();
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [filters, setFilters] = useState<FilterState>({});
  const debouncedSearchQuery = useDebounce(searchQuery, 700);

  // Fetch plans for filter dropdown
  const { data: plansData } = useGetAllApi("/admin/plans/get-plan", "plans", {
    includeFeatures: true,
  });
  const plans = plansData?.data?.records || [];

  // ClientInfo.tsx - Update the queryParams section
  const queryParams: any = {
    page: currentPage,
    pageSize,
    sortBy: sorting[0]?.id || "createdAt",
    sortOrder: sorting[0]?.desc ? "desc" : "asc",
    search: debouncedSearchQuery,
    // Send correct types:
    ...(filters.paymentDone !== undefined && {
      paymentDone: filters.paymentDone,
    }), // boolean
    ...(filters.isActive !== undefined && { isActive: filters.isActive }), // boolean
    ...(filters.planId !== undefined && { planId: filters.planId }), // number
    ...(filters.expiryFilter && { expiryFilter: filters.expiryFilter }),
    ...(filters.expiryStartDate && {
      expiryStartDate: filters.expiryStartDate,
    }),
    ...(filters.expiryEndDate && { expiryEndDate: filters.expiryEndDate }),
  };

  const { data: clientInfo, isPending } = useGetAllApi(
    "/admin/clients",
    "clients",
    queryParams
  );
console.log("values",values)
  const { mutate: deleteClient } = useDeleteApi("/admin/clients", {
    onSuccess: (data) => {
      alert(data?.data.message || "Client Deleted Successfully!");
      queryClient.invalidateQueries({
        queryKey: ["clients"],
      });
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed To Delete Client!");
    },
  });

  const columns: ColumnDef<TClient>[] = [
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
      accessorKey: "organizationName",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Organization
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4 text-gray-500" />
          <span>{row.original.organizationName}</span>
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Email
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
    //   accessorKey: "paymentDone",
    //   header: () => <span className="font-semibold text-base">Payment</span>,
    //   size: 100,
    //   cell: ({ row }) => (
    //     <span
    //       className={`px-2 py-1 rounded-full text-xs font-medium ${
    //         row.original.paymentDone
    //           ? "bg-green-100 text-green-800"
    //           : "bg-yellow-100 text-yellow-800"
    //       }`}
    //     >
    //       {row.original.paymentDone ? "Paid" : "Trial"}
    //     </span>
    //   ),
    // },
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
      size: 100,
      cell: ({ row }) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-medium ${
            row.original.isActive
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {row.original.isActive ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      id: "plan",
      header: () => <span className="font-semibold text-base">Plan</span>,
      size: 120,
      cell: ({ row }) => {
        const plan = row.original.plan;
        if (!plan) {
          return <span className="text-gray-500 text-xs">No Plan</span>;
        }

        return (
          <div className="flex flex-col gap-1">
            <span
              className={`px-2 py-1 rounded text-xs font-medium ${
                row.original.paymentDone
                  ? "bg-green-100 text-green-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {plan.name}
            </span>
          </div>
        );
      },
    },
    {
      id: "planAmount",
      header: () => (
        <span className="font-semibold text-base">Plan Amount</span>
      ),
      size: 120,
      cell: ({ row }) => {
        const plan : any = row.original.plan;
        if (!plan) {
          return <span className="text-gray-500 text-xs">No Plan</span>;
        }
        return <span className="text-xs font-medium"> {row.original.planAmount || 0}</span>;
      },
    },
    {
      accessorKey: "ActualEndDate",
      header: () => <span className="font-semibold text-base">Expiry</span>,
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-gray-500" />
          <span>{formatDate(row.original.ActualEndDate)}</span>
        </div>
      ),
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
        </div>
      ),
    },
  ];

  const handleEdit = (values: TClient) => {
    setValues(values);
    setIsAdding(false);
    setOpenModal(true);
  };

  const handleDelete = async () => {
    if (recordToDelete) {
      deleteClient(recordToDelete);
      setIsDeleteDialogOpen(false);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= (clientInfo?.data?.pagination?.totalPages || 0)) {
      setCurrentPage(page);
    }
  };

  const handleApplyFilters = () => {
    setCurrentPage(1); // Reset to first page when filters change
  };

  useMemo(() => {
    if (clientInfo && clientInfo?.data?.pagination?.currentPage < currentPage) {
      setCurrentPage(1);
    }
  }, [clientInfo, currentPage]);

  return (
    <div className="p-1">
      <h1 className="text-center text-2xl mb-1 bg-primary text-white rounded-lg">
        Client Master
      </h1>

      <DataTable2
        columns={columns}
        isLoading={isPending}
        data={clientInfo?.data?.records || []}
        pageSize={pageSize}
        totalPages={clientInfo?.data?.pagination.totalPages || 0}
        currentPage={currentPage}
        onSearch={setSearchQuery}
        onPageChange={handlePageChange}
        sorting={sorting}
        setSorting={setSorting}
        setIsAdding={setIsAdding}
        setOpenModal={setOpenModal}
        userType={userType}
        setUserType={setUserType}
        filters={filters}
        onFilterChange={setFilters}
        onApplyFilters={handleApplyFilters}
        plans={plans}
      />
      <ClientEditModal
        values={values}
        openModal={openModal}
        setOpenModal={setOpenModal}
        isAdding={isAdding}
      />
      <DeleteDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default ClientInfo;
