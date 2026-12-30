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
import { useAddApi, useEditApi, useGetAllApi } from "@/hooks/use-api";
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
import type { TJobProfile } from "@/types/admin";
import { jobProfileSchema } from "@/validations/admin";

interface ModalProps {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  values?: TJobProfile;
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
  const [formData, setFormData] = useState<TJobProfile>(Object);

  const { data: industries } = useGetAllApi("/industry-master", "industries", {
    page: 1,
    pageSize: 100,
    sortOrder: "asc",
  });

  console.log(industries?.data?.records, "industries data");

  const { mutate: addJobProfile } = useAddApi<TJobProfile>(
    "/job-profile-master/create",

    {
      onSuccess: (data) => {
        alert(data?.data.message || "Job Profile added successfully!");
        form.reset();
      },
      onError: (error: any) => {
        alert(error?.response.data.message || "Failed to add job profile");
      },
      onSettled: async () => {
        return await queryClient.invalidateQueries({
          queryKey: ["job-profiles"],
        });
      },
    }
  );

  const { mutate: editJobProfile } = useEditApi<TJobProfile>(
    "/job-profile-master/update",
    {
      onSuccess: (data) => {
        alert(data?.data.message || "Job Profile updated successfully!");
      },
      onError: (error: any) => {
        alert(error?.response.data.message || "Failed to update job profile");
      },
      onSettled: async () => {
        return await queryClient.invalidateQueries({
          queryKey: ["job-profiles"],
        });
      },
    }
  );

  const form = useForm<z.infer<typeof jobProfileSchema>>({
    resolver: zodResolver(jobProfileSchema),
    defaultValues: {
      id: values?.id,
      jobCode: "",
      jobTitle: "",
      industryId: "",
      isActive: true,
    },
  });
  console.log(form.formState.errors, "form errors");

  const industryData = industries?.data?.records || [];
  useEffect(() => {
    if (!isAdding) {
      form.reset(values);
      console.log("values in edit modal:", values);
    } else {
      form.reset({
        id: undefined,
        jobCode: "",
        jobTitle: "",
        industryId: "",
        isActive: true,
      });
    }
  }, [values, isAdding, form]);

  async function handleConfirm() {
    if (isAdding) {
      addJobProfile(formData);
    } else {
      editJobProfile(formData);
    }
    setIsDialogOpen(false);
    setOpenModal(false);
  }

  function onSubmit(values: z.infer<typeof jobProfileSchema>) {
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
                  {isAdding ? "Add Job Profile" : "Edit Job Profile"}
                </DialogTitle>
                <DialogDescription />
              </DialogHeader>
              <div className="flex justify-between">
                <FormField
                  control={form.control}
                  name="jobTitle"
                  render={({ field }) => (
                    <FormItem className="flex items-start w-full">
                      <FormLabel className="mr-16 whitespace-nowrap">
                        Job Title {[...mandatory]}{" "}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full">
                          <Input
                            placeholder="Enter job title"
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
              <div className="flex justify-between">
                <FormField
                  control={form.control}
                  name="jobCode"
                  render={({ field }) => (
                    <FormItem className="flex items-start w-full">
                      <FormLabel className="mr-16 whitespace-nowrap">
                        Job Code {[...mandatory]}{" "}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full">
                          <Input
                            placeholder="Enter job code"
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
              <div className="flex justify-between">
                <FormField
                  control={form.control}
                  name="industryId"
                  render={({ field }) => (
                    <FormItem className="flex items-start w-full">
                      <FormLabel className="mr-16 whitespace-nowrap">
                        Industry <span className="text-red-500">*</span>
                      </FormLabel>

                      <div className="flex flex-col w-full">
                        <FormControl>
                          <select
                            className="w-full border rounded p-1"
                            value={field.value}
                            onChange={field.onChange}
                          >
                            <option value="">Select Industry</option>

                            {industryData?.map((industry: any) => (
                              <option key={industry.id} value={industry.id}>
                                {industry.industryName}
                              </option>
                            ))}
                          </select>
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
