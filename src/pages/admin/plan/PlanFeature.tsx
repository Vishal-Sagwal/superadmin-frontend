import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import mandatory from "@/utils/mandatory";
import { useAddApi, useGetAllApi } from "@/hooks/use-api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch } from "react-hook-form";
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
import { planFeatureSchema } from "@/validations";
import type { TPlan, TPlanFeature } from "@/types/admin";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface ModalProps {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  values?: TPlan;
}

export function PlanFeature({ openModal, setOpenModal, values }: ModalProps) {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<TPlanFeature>(Object);

  const form = useForm<z.infer<typeof planFeatureSchema>>({
    resolver: zodResolver(planFeatureSchema),
    defaultValues: {
      id: undefined,
      planId: 0,
      featureId: 0,
      value: "",
      type: "",
    },
  });

  const { mutate: addFeature } = useAddApi("/admin/plans/create-plan-feature", {
    onSuccess: (data) => {
      alert(data?.data.message || "Plan Feature added successfully!");
      form.reset();
      setOpenModal(false);
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed to add plan feature!");
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({
        queryKey: ["plans"],
      });
    },
  });

  const { data: plans } = useGetAllApi("/admin/plans/get-plan", "plans");
  const { data: features } = useGetAllApi(
    "/admin/plans/get-feature",
    "features"
  );

  useEffect(() => {
    form.reset({
      planId: values?.id,
    });
  }, [form, values?.id]);

  async function handleConfirm() {
    addFeature(formData);
    setIsDialogOpen(false);
  }

  function onSubmit(values: z.infer<typeof planFeatureSchema>) {
    setFormData(values);
    setIsDialogOpen(true);
  }

  const type = useWatch({
    control: form.control,
    name: "type",
  });

  return (
    <>
      <Dialog open={openModal} onOpenChange={() => setOpenModal(false)}>
        <DialogContent className="w-auto min-w-lg">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <DialogHeader>
                <DialogTitle>Add Plan Feature</DialogTitle>
              </DialogHeader>
              <DialogDescription />
              <FormField
                control={form.control}
                name="planId"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-6">
                      Plan {[...mandatory]}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full">
                        <Select
                          onValueChange={(value) =>
                            field.onChange(Number(value))
                          }
                          value={field.value ? field.value.toString() : ""}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select a plan" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {plans?.data.records.map(
                                (plan: { name: string; id: number }) => (
                                  <SelectItem
                                    value={plan.id.toString()}
                                    key={plan.id}
                                  >
                                    {plan.name}
                                  </SelectItem>
                                )
                              )}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="featureId"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-1">
                      Feature {[...mandatory]}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full ">
                        <Select
                        
                          onValueChange={(value) =>
                            field.onChange(Number(value))
                          }
                          value={field.value ? field.value.toString() : ""}
                        >
                          <SelectTrigger className="w-full max-w-[400px]">
                            <SelectValue placeholder="Select a feature" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {features?.data.records.map(
                                (feature: { label: string; id: number }) => (
                                  <SelectItem
                                    value={feature.id.toString()}
                                    key={feature.id}
                                  >
                                    {feature.label}
                                  </SelectItem>
                                )
                              )}
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-5">
                      Type {[...mandatory]}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full">
                        <Select
                          onValueChange={(value) => {
                            field.onChange(value);
                            form.setValue("value", "");
                          }}
                          value={field.value}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select a type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="NUMBER">Number</SelectItem>
                              <SelectItem value="BOOLEAN">Boolean</SelectItem>
                              <SelectItem value="TEXT">Text</SelectItem>
                            </SelectGroup>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              {type === "NUMBER" && (
                <FormField
                  control={form.control}
                  name="value"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-4 whitespace-nowrap">
                        Value {[...mandatory]}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full flex">
                          <Input
                            placeholder="Enter value"
                            value={field.value ? field.value.toString() : ""}
                            onChange={(e) =>
                              field.onChange(
                                Number(e.target.value) ? e.target.value : ""
                              )
                            }
                          />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
              )}
              {type === "TEXT" && (
                <FormField
                  control={form.control}
                  name="value"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-4 whitespace-nowrap">
                        Value {[...mandatory]}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full flex">
                          <Input
                            placeholder="Enter value"
                            value={field.value ? field.value.toString() : ""}
                            onChange={(e) => field.onChange(e.target.value)}
                          />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
              )}
              {type === "BOOLEAN" && (
                <FormField
                  control={form.control}
                  name="value"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-4 whitespace-nowrap">
                        Value {[...mandatory]}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full">
                          <Select
                            onValueChange={field.onChange}
                            value={field.value}
                          >
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select a type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                <SelectItem value="TRUE">True</SelectItem>
                                <SelectItem value="FALSE">False</SelectItem>
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
              )}
              <DialogFooter>
                <Button type="submit">Submit</Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      <EditDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        isAdding={false}
        handleConfirm={handleConfirm}
      />
    </>
  );
}
