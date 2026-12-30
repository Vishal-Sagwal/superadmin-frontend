import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { useDeleteApi } from "@/hooks/use-api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { planSchema } from "@/validations";
import type { TPlan } from "@/types/admin";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Trash2 } from "lucide-react";
import DeleteDialog from "@/components/DeleteDialog";

interface ModalProps {
  openModal: boolean;
  currentPage?: number;
  values?: TPlan;
  setOpenModal: (open: boolean) => void;
}

export function Feature({
  values,
  openModal,
  setOpenModal,
}: ModalProps) {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<number>();

  const form = useForm<z.infer<typeof planSchema>>({
    resolver: zodResolver(planSchema),
    defaultValues: {
      id: undefined,
      code: "",
      description: "",
      currency: "",
      unitAmount: 0,
      trialPeriodDays: 0,
      isActive: true,
    },
  });

  const { mutate: deletePlanFeature } = useDeleteApi(
    "/admin/plans/delete-plan-feature",
    {
      onSuccess: (data) => {
        alert(
          data?.data.message ||
            "Plan Feature Deleted Successfully!"
        );
        queryClient.invalidateQueries({
          queryKey: ["plans"],
        });
      },
      onError: (error: any) => {
        alert(
          error?.response.data.message ||
            "Failed To Delete Plan Feature!"
        );
      },
    }
  );

  useEffect(() => {
    form.reset(values);
  }, [form, values]);

  const handleDelete = async () => {
    if (recordToDelete) {
      deletePlanFeature(recordToDelete);
      setIsDialogOpen(false);
    }
  };

  return (
    <>
      <Dialog
        open={openModal}
        onOpenChange={() => setOpenModal(false)}
      >
        <DialogContent className="w-full min-w-5xl">
          <DialogHeader>
            <DialogTitle>List of Features</DialogTitle>
          </DialogHeader>

          <DialogDescription />

          {/* 🔹 Scrollable Table Wrapper */}
          <div className="relative border rounded-md">
            <div className="max-h-[60vh] overflow-x-auto overflow-y-auto">
              <Table className="min-w-[700px] bg-white">
                {/* Header */}
                <TableHeader className="sticky top-0 z-10 bg-gray-100">
                  <TableRow>
                    <TableHead className="w-[60px]">
                      S.No.
                    </TableHead>
                    <TableHead>Feature</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead className="w-[80px] text-center">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>

                {/* Body */}
                <TableBody>
                  {values?.features?.length ? (
                    values.features.map(
                      (feature, index: number) => (
                        <TableRow key={feature.id}>
                          <TableCell>
                            {index + 1}
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            {feature.label}
                          </TableCell>
                          <TableCell>
                            {feature.type}
                          </TableCell>
                          <TableCell>
                            {feature.value}
                          </TableCell>
                          <TableCell className="text-center">
                            <Button
                              variant="outline"
                              size="icon"
                              onClick={() => {
                                setRecordToDelete(
                                  Number(feature.id)
                                );
                                setIsDialogOpen(true);
                              }}
                            >
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      )
                    )
                  ) : (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="h-24 text-center"
                      >
                        No features found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* 🔹 Delete Confirmation Dialog */}
      <DeleteDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        handleDelete={handleDelete}
      />
    </>
  );
}
