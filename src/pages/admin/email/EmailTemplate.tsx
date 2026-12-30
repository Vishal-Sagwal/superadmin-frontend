import { useMemo, useState } from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditModal } from "@/pages/admin/email/EditModal";
import { DataTable } from "@/components/DataTable";
import { useDebounce } from "@/hooks/use-debounce";
import DeleteDialog from "@/components/DeleteDialog";
import { useQueryClient } from "@tanstack/react-query";
import type { TEmailTemplate } from "@/types/admin";
import { useDeleteApi, useGetAllApi } from "@/hooks/use-api";

function EmailTemplate() {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "name", desc: false },
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [values, setValues] = useState<TEmailTemplate>();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<string>();
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const debouncedSearchQuery = useDebounce(searchQuery, 700);

  const { data: templates, isPending } = useGetAllApi(
    "/email/templates",
    "templates",
    {
      page: currentPage,
      pageSize,
      sortBy: sorting[0].id,
      sortOrder: sorting[0].desc ? "desc" : "asc",
      search: debouncedSearchQuery,
    }
  );

  const { mutate: deleteTemplate } = useDeleteApi("/email/templates", {
    onSuccess: (data) => {
      alert(data?.data.message || "Email Template Deleted Successfully!");
      queryClient.invalidateQueries({
        queryKey: ["templates"],
      });
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed To Delete Email Template!");
    },
  });

  const columns: ColumnDef<TEmailTemplate>[] = [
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
      accessorKey: "subject",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Subject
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
      accessorKey: "body",
      header: () => <span className="font-semibold text-base">Body</span>,
      cell: ({ row }) => (
        <div className="whitespace-pre-wrap max-w-xs overflow-hidden">
          <span className="text-gray-600">
            {row.original.body.slice(0, 50)}
          </span>
          <span className="text-black">...</span>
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

  const handleEdit = (values: TEmailTemplate) => {
    setValues(values);
    setIsAdding(false);
    setOpenModal(true);
  };

  const handleDelete = async () => {
    if (recordToDelete) {
      deleteTemplate(recordToDelete as any);
      setIsDeleteDialogOpen(false);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= (templates?.data?.pages || 0)) {
      setCurrentPage(page);
    }
  };

  useMemo(() => {
    if (templates && templates?.data?.pages < currentPage) {
      setCurrentPage(1);
    }
  }, [templates, currentPage]);

  return (
    <div className=" p-1">
      <h1 className="text-center text-2xl mb-1 bg-primary text-white rounded-lg">
        Email Template
      </h1>
      <DataTable
        columns={columns}
        isLoading={isPending}
        data={templates?.data?.records || []}
        pageSize={pageSize}
        totalPages={templates?.data?.pages || 0}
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
      <DeleteDialog
        open={isDeleteDialogOpen}
        onOpenChange={setIsDeleteDialogOpen}
        handleDelete={handleDelete}
      />
    </div>
  );
}

export default EmailTemplate;
