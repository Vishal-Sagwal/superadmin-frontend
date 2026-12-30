import { useMemo, useState } from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditModal } from "@/pages/admin/module/EditModal";
import { DataTable } from "@/components/DataTable";
import { useDebounce } from "@/hooks/use-debounce";
import { useDeleteApi, useGetAllApi } from "@/hooks/use-api";
import type { TModule } from "@/types/admin";
import DeleteDialog from "@/components/DeleteDialog";
import { useQueryClient } from "@tanstack/react-query";

function Module() {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "name", desc: false },
  ]);
    const queryClient = useQueryClient();
  const [openModal, setOpenModal] = useState(false);
  const [values, setValues] = useState<TModule>();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<number>();
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const debouncedSearchQuery = useDebounce(searchQuery, 700);

  const { data: modules, isPending } = useGetAllApi(
    "/admin/modules",
    "modules",
    {
      page: currentPage,
      pageSize,
      sortBy: sorting[0].id,
      sortOrder: sorting[0].desc ? "desc" : "asc",
      search: debouncedSearchQuery,
    }
  );

  const { mutate: deleteModule } = useDeleteApi("/admin/modules", {
    onSuccess: (data) => {
      alert(data?.data.message || "Module deleted successfully!");
      queryClient.invalidateQueries({
        queryKey: ["modules"],
      });
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed to delete module!");
    },
  });

  const columns: ColumnDef<TModule>[] = [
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
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Description
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : (
            <ArrowDown className="ml-2 h-4 w-4" />
          )}
        </Button>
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
        <div className="flex justify-end gap-2 mr-10">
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

  const handleEdit = (values: TModule) => {
    setIsAdding(false);
    setOpenModal(true);
    setValues(values);
  };

  const handleDelete = async () => {
    if (recordToDelete) {
      deleteModule(recordToDelete);
      setIsDeleteDialogOpen(false);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= (modules?.data?.pages || 0)) {
      setCurrentPage(page);
    }
  };

  useMemo(() => {
    if (modules && modules?.data?.pages < currentPage) {
      setCurrentPage(1);
    }
  }, [modules, currentPage]);

  return (
    <div className=" p-1">
      <h1 className="text-center text-2xl mb-1 bg-primary text-white rounded-lg">
        Program Master
      </h1>
      <DataTable
        columns={columns}
        isLoading={isPending}
        data={modules?.data?.records || []}
        pageSize={pageSize}
        totalPages={modules?.data?.pages || 0}
        currentPage={currentPage}
        onSearch={setSearchQuery}
        onPageChange={handlePageChange}
        sorting={sorting}
        setSorting={setSorting}
        setIsAdding={setIsAdding}
        setOpenModal={setOpenModal}
      />
      <EditModal
        openModal={openModal}
        values={values}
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

export default Module;
