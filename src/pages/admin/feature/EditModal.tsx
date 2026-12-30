import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import mandatory from "@/utils/mandatory";
import { useAddApi, useEditApi } from "@/hooks/use-api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import EditDialog from "@/components/EditDialog";
import { featureSchema } from "@/validations";
import type { TFeature } from "@/types/admin";

interface ModalProps {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  values?: TFeature;
  isAdding?: boolean;
  currentPage?: number;
}

export function EditModal({
  openModal,
  values,
  setOpenModal,
  isAdding = false,
}: ModalProps) {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<TFeature>(Object);

  const { mutate: addFeature } = useAddApi<TFeature>(
    "/admin/plans/create-feature",
    {
      onSuccess: (data) => {
        alert(data?.data.message || "Feature added successfully!");
        form.reset();
      },
      onError: (error: any) => {
        alert(error?.response.data.message || "Failed to add feature!");
      },
      onSettled: async () => {
        return await queryClient.invalidateQueries({
          queryKey: ["features"],
        });
      },
    }
  );

  const { mutate: editFeature } = useEditApi<TFeature>(
    "/admin/plans/update-feature",
    {
      onSuccess: (data) => {
        alert(data?.data.message || "Module updated successfully!");
      },
      onError: (error: any) => {
        alert(error?.response.data.message || "Failed to update module!");
      },
      onSettled: async () => {
        return await queryClient.invalidateQueries({
          queryKey: ["features"],
        });
      },
    }
  );

  const form = useForm<z.infer<typeof featureSchema>>({
    resolver: zodResolver(featureSchema),
    defaultValues: {
      id: undefined,
      label: "",
    },
  });

  useEffect(() => {
    if (!isAdding) {
      form.reset(values);
    } else {
      form.reset({
        id: undefined,
        label: "",
      });
    }
  }, [values, isAdding, form]);

  async function handleConfirm() {
    if (isAdding) {
      addFeature({ ...formData, key: Date.now().toString() });
    } else {
      editFeature({ ...formData, key: undefined });
    }
    setIsDialogOpen(false);
    setOpenModal(false);
  }

  function onSubmit(values: z.infer<typeof featureSchema>) {
    setFormData(values);
    setIsDialogOpen(true);
  }

  return (
    <>
      <Dialog open={openModal} onOpenChange={() => setOpenModal(false)}>
        <DialogContent className="sm:max-w-[460px]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <DialogHeader>
                <DialogTitle>
                  {isAdding ? "Add Feature" : "Edit Feature"}
                </DialogTitle>
                <DialogDescription />
              </DialogHeader>
              <div className="flex justify-between">
                <FormField
                  control={form.control}
                  name="label"
                  render={({ field }) => (
                    <FormItem className="flex items-start w-full">
                      <FormLabel className="mr-16 whitespace-nowrap">
                        Feature {[...mandatory]}{" "}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full">
                          <Input
                            placeholder="Enter feature name"
                            {...field}
                            type="text"
                          />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
              </div>
              <DialogFooter>
                <Button type="submit" className="font-semibold">
                  {isAdding ? "Add Record" : "Save changes"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <EditDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        isAdding={isAdding}
        handleConfirm={handleConfirm}
      />
    </>
  );
}
