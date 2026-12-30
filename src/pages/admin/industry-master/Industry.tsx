import { useMemo, useState } from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IndustryModal } from "@/pages/admin/industry-master/EditModal";
import { DataTable } from "@/components/DataTable";
import { useDebounce } from "@/hooks/use-debounce";
import DeleteDialog from "@/components/DeleteDialog";
import { useQueryClient } from "@tanstack/react-query";
import { useDeleteApi, useGetAllApi } from "@/hooks/use-api";
import type { TIndustry } from "@/types/admin";

function Industry() {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "industryName", desc: false },
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [values, setValues] = useState<TIndustry>();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<number>();
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const debouncedSearchQuery = useDebounce(searchQuery, 700);

  const { data: industries, isPending } = useGetAllApi(
    "/industry-master",
    "industries",
    {
      page: currentPage,
      pageSize,
      sortBy: sorting[0].id,
      sortOrder: sorting[0].desc ? "desc" : "asc",
      search: debouncedSearchQuery,
    }
  );

  const { mutate: deleteJobProfile } = useDeleteApi("/industry-master/delete", {
    onSuccess: (data) => {
      alert(data?.data.message || "Industry deleted successfully!");
      queryClient.invalidateQueries({
        queryKey: ["industries"],
      });
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed to delete industry!");
    },
  });

  const columns: ColumnDef<TIndustry>[] = [
    {
      id: "serial",
      header: () => <span className="font-semibold text-base">S No.</span>,
      cell: ({ row }) => (currentPage - 1) * pageSize + row.index + 1,
      size: 40,
    },

    {
      accessorKey: "industryName",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Industry Name
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : (
            <ArrowDown className="ml-2 h-4 w-4" />
          )}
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
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : (
            <ArrowDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      ),
    },

    {
      id: "actions",
      header: () => (
        <span className="font-semibold text-base flex justify-end mr-9">
          Actions
        </span>
      ),
      cell: ({ row }: any) => (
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

  const handleEdit = (values: TIndustry) => {
    setIsAdding(false);
    setOpenModal(true);
    setValues(values);
  };

  const handleDelete = async () => {
    if (recordToDelete) {
      deleteJobProfile(recordToDelete);
      setIsDeleteDialogOpen(false);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= (industries?.data?.pages || 0)) {
      setCurrentPage(page);
    }
  };

  useMemo(() => {
    if (industries && industries?.data?.pages < currentPage) {
      setCurrentPage(1);
    }
  }, [industries, currentPage]);

  return (
    <div className=" p-1">
      <h1 className="text-center text-2xl mb-1 bg-primary text-white rounded-lg ">
        Industry Master
      </h1>
      <DataTable
        columns={columns}
        isLoading={isPending}
        data={industries?.data?.records || []}
        pageSize={pageSize}
        totalPages={industries?.data?.pages || 0}
        currentPage={currentPage}
        onSearch={setSearchQuery}
        onPageChange={handlePageChange}
        sorting={sorting}
        setSorting={setSorting}
        setIsAdding={setIsAdding}
        setOpenModal={setOpenModal}
      />
      <IndustryModal
        openModal={openModal}
        values={values}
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

export default Industry;
