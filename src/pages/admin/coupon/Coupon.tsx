import { useMemo, useState } from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditModal } from "@/pages/admin/coupon/EditModal";
import { DataTable } from "@/components/DataTable";
import { useDebounce } from "@/hooks/use-debounce";
import DeleteDialog from "@/components/DeleteDialog";
import { useQueryClient } from "@tanstack/react-query";
import type { TCoupon } from "@/types/admin";
import { useDeleteApi, useGetAllApi } from "@/hooks/use-api";
import { format } from "date-fns";

function Coupon() {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "endDate", desc: true },
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [values, setValues] = useState<TCoupon>();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<string>();
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const debouncedSearchQuery = useDebounce(searchQuery, 700);

  const { data: coupons, isPending } = useGetAllApi(
    "/admin/plans/get-coupons",
    "coupons",
    {
      page: currentPage,
      pageSize,
      sortBy: sorting[0].id,
      sortOrder: sorting[0].desc ? "desc" : "asc",
      search: debouncedSearchQuery,
    }
  );

  const { mutate: deleteCoupon } = useDeleteApi("/admin/plans/delete-coupons", {
    onSuccess: (data) => {
      alert(data?.data.message || "Coupon Deleted Successfully!");
      queryClient.invalidateQueries({
        queryKey: ["coupons"],
      });
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed To Delete Coupon!");
    },
  });

  const columns: ColumnDef<TCoupon & { plansName: string[] }>[] = [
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
      accessorKey: "discountValue",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Discount
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      cell: ({ row }) => {
        const discountValue = row.original.discountValue;
        const discountType = row.original.discountType;

        return (
          <p>
            {discountValue} {discountType}
          </p>
        );
      },
      size: 100,
    },
    {
      accessorKey: "maximumDiscount",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Min/Max Discount
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      cell: ({ row }) => {
        const maximumDiscount = row.original.maximumDiscount;
        const minimumAmount = row.original.minimumAmount;

        return (
          <p>
            Min: {minimumAmount}, Max: {maximumDiscount}
          </p>
        );
      },
    },
    {
      accessorKey: "usageLimit",
      header: ({ column }) => (
        <div
          className="flex flex-col justify-end rounded hover:bg-white hover:text-black items-center cursor-pointer"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <Button
            className="-mr-4 font-semibold text-base p-0 hover:bg-transparent"
            variant="ghost"
          >
            Usage Limit
            {sorting[0]?.id === column.id &&
              (column.getIsSorted() === "asc" ? (
                <ArrowUp className="h-4 w-4" />
              ) : (
                <ArrowDown className="h-4 w-4" />
              ))}
          </Button>
          <span className="block text-center">(times)</span>
        </div>
      ),
      cell: ({ row }) => (
        <span className="text-right block">{row.original.usageLimit}</span>
      ),
    },
    {
      accessorKey: "usageLimitPerUser",
      header: ({ column }) => (
        <div
          className="flex flex-col justify-end rounded hover:bg-white hover:text-black items-center cursor-pointer"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          <Button
            className="-mr-4 font-semibold text-base p-0 hover:bg-transparent"
            variant="ghost"
          >
            Usage Limit
            {sorting[0]?.id === column.id &&
              (column.getIsSorted() === "asc" ? (
                <ArrowUp className="h-4 w-4" />
              ) : (
                <ArrowDown className="h-4 w-4" />
              ))}
          </Button>
          <span className="block text-center">Per User (times)</span>
        </div>
      ),
      cell: ({ row }) => (
        <span className="text-right block">
          {row.original.usageLimitPerUser}
        </span>
      ),
    },
    {
      accessorKey: "startDate",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Start Date
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      cell: ({ row }) => (
        <p>
          {row.original.startDate
            ? format(row.original.startDate, "dd/MM/yyyy")
            : ""}
        </p>
      ),
    },
    {
      accessorKey: "endDate",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          End Date
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      cell: ({ row }) => (
        <p>
          {row.original.endDate
            ? format(row.original.endDate, "dd/MM/yyyy")
            : ""}
        </p>
      ),
    },
    {
      accessorKey: "plansName",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Eligible Plans
          {sorting[0]?.id === column.id &&
            (column.getIsSorted() === "asc" ? (
              <ArrowUp className="h-4 w-4" />
            ) : (
              <ArrowDown className="h-4 w-4" />
            ))}
        </Button>
      ),
      cell: ({ row }) => {
        const plans = row.original.plansName;
        return (
          <div>
            {plans.map((plan: string, index: number) => (
              <p key={plan}>
                {index + 1}. {plan}
              </p>
            ))}
          </div>
        );
      },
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
      size: 100, // Minimize column width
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
        <div className="flex justify-end gap-2 mr-5">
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
              setRecordToDelete(row.original.id);
              setIsDeleteDialogOpen(true);
            }}
          >
            <Trash2 color="red" className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const handleEdit = (values: TCoupon) => {
    setValues(values);
    setIsAdding(false);
    setOpenModal(true);
  };

  const handleDelete = async () => {
    if (recordToDelete) {
      deleteCoupon(recordToDelete as any);
      setIsDeleteDialogOpen(false);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= (coupons?.data?.pages || 0)) {
      setCurrentPage(page);
    }
  };

  useMemo(() => {
    if (coupons && coupons?.data?.pages < currentPage) {
      setCurrentPage(1);
    }
  }, [coupons, currentPage]);

  return (
    <div className=" p-1">
      <h1 className="text-center text-2xl mb-1 bg-primary text-white rounded-lg">
        Coupon Master
      </h1>
      <DataTable
        columns={columns}
        isLoading={isPending}
        data={coupons?.data?.records || []}
        pageSize={pageSize}
        totalPages={coupons?.data?.pages || 0}
        currentPage={currentPage}
        onSearch={setSearchQuery}
        onPageChange={handlePageChange}
        sorting={sorting}
        setSorting={setSorting}
        setIsAdding={setIsAdding}
        setOpenModal={setOpenModal}
      ></DataTable>
      <EditModal
        values={values}
        openModal={openModal}
        setOpenModal={setOpenModal}
        currentPage={currentPage}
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

export default Coupon;
