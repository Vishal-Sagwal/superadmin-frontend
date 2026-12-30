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
import { moduleSchema } from "@/validations";
import type { TModule } from "@/types/admin";
import { Checkbox } from "@/components/ui/checkbox";

interface ModalProps {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  values?: TModule;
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
  const [formData, setFormData] = useState<TModule>(Object);

  const { mutate: addModule } = useAddApi<TModule>("/admin/modules", {
    onSuccess: (data) => {
      alert(data?.data.message || "Module added successfully!");
      form.reset();
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed to add module!");
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({
        queryKey: ["modules"],
      });
    },
  });

  const { mutate: editModule } = useEditApi<TModule>("/admin/modules", {
    onSuccess: (data) => {
      alert(data?.data.message || "Module updated successfully!");
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed to update module!");
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({
        queryKey: ["modules"],
      });
    },
  });

  const form = useForm<z.infer<typeof moduleSchema>>({
    resolver: zodResolver(moduleSchema),
    defaultValues: {
      id: undefined,
      name: "",
      isActive : false
    },
  });

  useEffect(() => {
    if (!isAdding) {
      form.reset(values);
    } else {
      form.reset({
        id: undefined,
        name: "",
        isActive : false
      });
    }
  }, [values, isAdding, form]);

  async function handleConfirm() {
    if (isAdding) {
      addModule(formData);
    } else {
      editModule(formData);
    }
    setIsDialogOpen(false);
    setOpenModal(false);
  }

  function onSubmit(values: z.infer<typeof moduleSchema>) {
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
                  {isAdding ? "Add Program" : "Edit Program"}
                </DialogTitle>
                <DialogDescription />
              </DialogHeader>
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="flex items-start w-full">
                    <FormLabel className="mr-8 whitespace-nowrap">
                      Program {[...mandatory]}{" "}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full">
                        <Input
                          placeholder="Enter module name"
                          {...field}
                          type="text"
                        />
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-4">
                    <FormLabel className="mr-16">Active</FormLabel>

                    <div className="flex flex-col">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={(checked) => field.onChange(checked)}
                        />
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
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
