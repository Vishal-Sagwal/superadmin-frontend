// UserInfo.tsx
import { useMemo, useState } from "react";
import type { ColumnDef, SortingState } from "@tanstack/react-table";
import { ArrowDown, ArrowUp, Edit2, ShieldCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditModal } from "@/pages/admin/user/EditModal";
import { DataTable2 } from "@/components/DataTable2";
import { useDebounce } from "@/hooks/use-debounce";
import DeleteDialog from "@/components/DeleteDialog";
import { useQueryClient } from "@tanstack/react-query";
import type { TUser } from "@/types/admin";
import { useDeleteApi, useGetAllApi } from "@/hooks/use-api";
import { Permission } from "./Permission";

interface UserInfoProps {
  userType: "clients" | "admins";
  setUserType: (type: "clients" | "admins") => void;
}

function UserInfo({ userType, setUserType }: UserInfoProps) {
  const queryClient = useQueryClient();
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const [searchQuery, setSearchQuery] = useState("");
  const [sorting, setSorting] = useState<SortingState>([
    { id: "firstName", desc: false },
  ]);
  const [openModal, setOpenModal] = useState(false);
  const [values, setValues] = useState<TUser>();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<number>();
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [openResetModal, setOpenResetModal] = useState(false);
  const debouncedSearchQuery = useDebounce(searchQuery, 700);

  const { data: userInfo, isPending } = useGetAllApi("/admin/users", "users", {
    page: currentPage,
    pageSize,
    sortBy: sorting[0].id,
    sortOrder: sorting[0].desc ? "desc" : "asc",
    search: debouncedSearchQuery,
  });

  const { mutate: deleteUser } = useDeleteApi("/admin/users", {
    onSuccess: (data) => {
      alert(data?.data.message || "User Deleted Successfully!");
      queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed To Delete User!");
    },
  });

  const handlePermissions = (values: TUser) => {
    setOpenResetModal(true);
    setValues(values);
  };

  const columns: ColumnDef<TUser & { designation: string }>[] = [
    {
      id: "serial",
      header: () => (
        <span className="font-semibold text-base whitespace-nowrap">S No.</span>
      ),
      cell: ({ row }) => (currentPage - 1) * pageSize + row.index + 1,
      size: 50,
    },
    {
      accessorKey: "firstName",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          First Name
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
      accessorKey: "lastName",
      header: ({ column }) => (
        <Button
          className="-ml-4 font-semibold text-base"
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Last Name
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
    {
      accessorKey: "designation",
      header: () => (
        <span className="font-semibold text-base">Designation</span>
      ),
      cell: ({ row }) => (
        <span className="capitalize">{row.original.designation}</span>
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
      size: 100,
      cell: ({ row }) => (row.original.isActive ? "Active" : "Inactive"),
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
            onClick={() => handlePermissions(row.original)}
          >
            <ShieldCheck color="green" className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const handleEdit = (values: TUser) => {
    setValues({ ...values, permissions: undefined });
    setIsAdding(false);
    setOpenModal(true);
  };

  const handleDelete = async () => {
    if (recordToDelete) {
      deleteUser(recordToDelete);
      setIsDeleteDialogOpen(false);
    }
  };

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= (userInfo?.data?.pages || 0)) {
      setCurrentPage(page);
    }
  };

  useMemo(() => {
    if (userInfo && userInfo?.data?.pages < currentPage) {
      setCurrentPage(1);
    }
  }, [userInfo, currentPage]);

  return (
    <div className="p-1">
      <h1 className="text-center text-2xl mb-1 bg-primary text-white rounded-lg">
        Admin Master
      </h1>

      <DataTable2
        columns={columns}
        isLoading={isPending}
        data={userInfo?.data?.records || []}
        pageSize={pageSize}
        totalPages={userInfo?.data?.pages || 0}
        currentPage={currentPage}
        onSearch={setSearchQuery}
        onPageChange={handlePageChange}
        sorting={sorting}
        setSorting={setSorting}
        setIsAdding={setIsAdding}
        setOpenModal={setOpenModal}
        userType={userType}
        setUserType={setUserType}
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
      <Permission
        openResetModal={openResetModal}
        setOpenResetModal={setOpenResetModal}
        values={values}
      />
    </div>
  );
}

export default UserInfo;
