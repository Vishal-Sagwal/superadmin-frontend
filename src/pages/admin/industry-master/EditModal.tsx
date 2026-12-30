import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useAddApi, useEditApi } from "@/hooks/use-api";
// import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { industrySchema } from "@/validations";
import EditDialog from "@/components/EditDialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import type { TIndustry } from "@/types/admin";
import { z } from "zod";

interface ModalProps {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  values?: TIndustry | any;
  isAdding?: boolean;
}

export function IndustryModal({
  openModal,
  setOpenModal,
  values,
  isAdding = false,
}: ModalProps) {
  const queryClient = useQueryClient();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [formData, setFormData] = useState<TIndustry | null>(null);

  const form = useForm<z.infer<typeof industrySchema>>({
    // resolver: zodResolver(industrySchema),
    // defaultValues: {
    //   industryCode: "",
    //   industryName: "",
    //   description: "",
    //   isActive: true,
    //   createdBy: null,
    // },
  });

  /* ✅ ADD API */
  const { mutate: addIndustry } = useAddApi<TIndustry>(
    "/industry-master/create",
    {
      onSuccess: (res) => {
        alert(res?.data?.message || "Industry added successfully!");
        form.reset();
      },
      onError: (err: any) => {
        alert(err?.response?.data?.message || "Failed to add industry");
      },
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: ["industries"] });
      },
    }
  );

  /* ✅ EDIT API (FIXED URL) */
  const { mutate: editIndustry } = useEditApi<TIndustry>(
    "/industry-master/update",
    {
      onSuccess: (res) => {
        alert(res?.data?.message || "Industry updated successfully!");
      },
      onError: (err: any) => {
        alert(err?.response?.data?.message || "Failed to update industry");
      },
      onSettled: () => {
        queryClient.invalidateQueries({ queryKey: ["industries"] });
      },
    }
  );

  /* ✅ Reset form properly on edit */
  useEffect(() => {
    if (values && !isAdding) {
      form.reset({
        industryCode: values.industryCode,
        industryName: values.industryName,
        description: values.description ?? "",
        isActive: values.isActive ?? true,
        createdBy: values.createdBy ?? null,
      });
    } else {
      form.reset();
    }
  }, [values, isAdding, form]);

  function onSubmit(values: z.infer<typeof industrySchema>) {
    setFormData(values);
    setConfirmOpen(true);
  }

  const handleConfirm = () => {
    if (!formData) return;

    if (isAdding) {
      addIndustry(formData);
    } else {
      editIndustry(formData);
    }

    setConfirmOpen(false);
    setOpenModal(false);
  };

  const handleModalClose = () => {
    form.reset({
      industryCode: '',
      industryName: '',
      description: "",
      isActive: true,
      createdBy:null,
    });
    setOpenModal(false);
  };

  return (
    <>
      <Dialog open={openModal} onOpenChange={() => handleModalClose()}>
        <DialogContent className="sm:max-w-[500px]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <DialogHeader>
                <DialogTitle>
                  {isAdding ? "Add Industry" : "Edit Industry"}
                </DialogTitle>
              </DialogHeader>

              <FormField
                name="industryCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Industry Code *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter industry code" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Industry Name */}
              <FormField
                name="industryName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Industry Name *</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter industry name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Description */}
              <FormField
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea {...field} placeholder="Enter description" />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Active */}
              <FormField
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel>Active</FormLabel>
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button type="submit">
                  {isAdding ? "Add Record" : "Save Changes"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Confirmation Dialog */}
      <EditDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        isAdding={isAdding}
        handleConfirm={handleConfirm}
      />
    </>
  );
}
