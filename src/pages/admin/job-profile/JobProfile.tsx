import { useMemo, useState } from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditModal } from "@/pages/admin/job-profile/EditModal";
import { DataTable } from "@/components/DataTable";
import { useDebounce } from "@/hooks/use-debounce";
import DeleteDialog from "@/components/DeleteDialog";
import { useQueryClient } from "@tanstack/react-query";
import { useDeleteApi, useGetAllApi } from "@/hooks/use-api";
import type { TJobProfile } from "@/types/admin";

function JobProfile() {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "name", desc: false },
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [values, setValues] = useState<TJobProfile>();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<number>();
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const debouncedSearchQuery = useDebounce(searchQuery, 700);

  const { data: jobProfiles, isPending } = useGetAllApi(
    "/job-profile-master",
    "job-profiles",
    {
      page: currentPage,
      pageSize,
      sortBy: sorting[0].id,
      sortOrder: sorting[0].desc ? "desc" : "asc",
      search: debouncedSearchQuery,
    }
  );

  const { mutate: deleteJobProfile } = useDeleteApi(
    "/job-profile-master/delete",
    {
      onSuccess: (data) => {
        alert(data?.data.message || "Job Profile deleted successfully!");
        queryClient.invalidateQueries({
          queryKey: ["job-profiles"],
        });
      },
      onError: (error: any) => {
        alert(error?.response.data.message || "Failed to delete job profile!");
      },
    }
  );

  const columns: ColumnDef<TJobProfile>[] = [
    {
      id: "serial",
      header: () => <span className="font-semibold text-base">S No.</span>,
      cell: ({ row }) => (currentPage - 1) * pageSize + row.index + 1,
      size: 40,
    },

    {
      accessorKey: "jobTitle",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Job Title
          {column.getIsSorted() === "asc" ? (
            <ArrowUp className="ml-2 h-4 w-4" />
          ) : (
            <ArrowDown className="ml-2 h-4 w-4" />
          )}
        </Button>
      ),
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
      cell: ({ row }: any) => <span>{row.original.industry.industryName}</span>,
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
              setRecordToDelete(row.original.id as any);
              setIsDeleteDialogOpen(true);
            }}
          >
            <Trash2 color="red" className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const handleEdit = (values: TJobProfile) => {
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
    if (page >= 1 && page <= (jobProfiles?.data?.pages || 0)) {
      setCurrentPage(page);
    }
  };

  useMemo(() => {
    if (jobProfiles && jobProfiles?.data?.pages < currentPage) {
      setCurrentPage(1);
    }
  }, [jobProfiles, currentPage]);

  return (
    <div className=" p-1">
      <h1 className="text-center text-2xl mb-1 bg-primary text-white rounded-lg ">
        Job Profile Master
      </h1>
      <DataTable
        columns={columns}
        isLoading={isPending}
        data={jobProfiles?.data?.records || []}
        pageSize={pageSize}
        totalPages={jobProfiles?.data?.pages || 0}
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

export default JobProfile;
