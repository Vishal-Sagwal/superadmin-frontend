import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import mandatory from "@/utils/mandatory";
import { useAddApi, useEditApi } from "@/hooks/use-api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useFieldArray } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import EditDialog from "@/components/EditDialog";
import { Checkbox } from "@/components/ui/checkbox";
import { planSchema } from "@/validations";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TPlan } from "@/types/admin";

interface ModalProps {
  openModal: boolean;
  isAdding: boolean;
  currentPage?: number;
  values?: TPlan;
  setOpenModal: (open: boolean) => void;
}

export function EditModal({
  values,
  openModal,
  setOpenModal,
  isAdding,
}: ModalProps) {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<TPlan>({
    name: "",
    code: "",
    currency: "",
    isActive: true,
    billingIntervals: [],
  });

  const form = useForm<z.infer<typeof planSchema>>({
    resolver: zodResolver(planSchema),
    defaultValues: {
      id: undefined,
      name: "",
      code: "",
      description: "",
      currency: "",
      unitAmount: 0,
      trialPeriodDays: 0,
      isActive: true,
      billingIntervals: [
        { interval: "MONTHLY", amount: undefined, discount: undefined },
      ],
    },
  });
  const handleModalClose = () => {
    form.reset({
      id: undefined,
      name: "",
      code: "",
      description: "",
      currency: "",
      unitAmount: 0,
      trialPeriodDays: 0,
      isActive: true,
      billingIntervals: [
        { interval: "MONTHLY", amount: undefined, discount: undefined },
      ],
    });
    setOpenModal(false);
    setFormData({
      name: "",
      code: "",
      currency: "",
      isActive: true,
      billingIntervals: [],
    });
  };

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "billingIntervals",
  });

  const { mutate: addPlan } = useAddApi("/admin/plans/create-plan", {
    onSuccess: (data) => {
      alert(data?.data.message || "Plan added successfully!");
      form.reset();
      handleModalClose();
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed to add plan!");
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ["plans"] });
    },
  });

  const { mutate: editUser } = useEditApi<
    TPlan & { amount: number; trialPeriod: number }
  >("/admin/plans/update-plan", {
    onSuccess: (data) => {
      alert(data?.data.message || "Plan Updated successfully!");
      handleModalClose();
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed To Update Plan!");
    },
    onSettled: async () => {
      await queryClient.invalidateQueries({ queryKey: ["plans"] });
    },
  });

  useEffect(() => {
    if (!isAdding && values) {
      form.reset({
        ...values,
        isActive: !!values.isActive,
        billingIntervals:
          values.billingIntervals && values.billingIntervals.length > 0
            ? values.billingIntervals
            : [{ interval: "MONTHLY", amount: undefined, discount: undefined }],
      });
    }
  }, [isAdding, values, form]);

  function onSubmit(values: z.infer<typeof planSchema>) {
    setFormData(values);
    setIsDialogOpen(true);
  }

  function handleConfirm() {
    const payload = {
      ...formData,
      billingIntervals: formData.billingIntervals,
      trialPeriod: formData.trialPeriodDays ?? 0,
      unitAmount: undefined,
      trialPeriodDays: undefined,
    };

    isAdding ? addPlan(payload) : editUser(payload as any);
    setIsDialogOpen(false);
  }

  return (
    <>
      <Dialog open={openModal} onOpenChange={handleModalClose}>
        <DialogContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <DialogHeader>
                <DialogTitle>{isAdding ? "Add Plan" : "Edit Plan"}</DialogTitle>
              </DialogHeader>

              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-11">
                      Name {[...mandatory]}
                    </FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter plan name" />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Code */}
              <FormField
                control={form.control}
                name="code"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-12">
                      Code {[...mandatory]}
                    </FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter code" />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Description (RESTORED) */}
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-6">Description</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter description" />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Currency */}
              <FormField
                control={form.control}
                name="currency"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-7">
                      Currency {[...mandatory]}
                    </FormLabel>
                    <FormControl>
                      <Select
                        value={field.value}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="INR">INR</SelectItem>
                          <SelectItem value="USD">USD</SelectItem>
                          <SelectItem value="EUR">EUR</SelectItem>
                          <SelectItem value="GBP">GBP</SelectItem>
                          <SelectItem value="AED">AED</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Billing Intervals */}
              <div className="border p-3 rounded space-y-3 h-[200px] overflow-y-auto">
                <div className="font-semibold">Billing Intervals</div>

                {fields.map((item, index) => (
                  <div key={item.id} className="grid grid-cols-4 gap-2">
                    <FormField
                      control={form.control}
                      name={`billingIntervals.${index}.interval`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Select
                              value={field.value}
                              onValueChange={field.onChange}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Interval" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="MONTHLY">Monthly</SelectItem>
                                <SelectItem value="QUARTERLY">
                                  Quarterly
                                </SelectItem>
                                <SelectItem value="HALFYEARLY">
                                  Half Yearly
                                </SelectItem>
                                <SelectItem value="YEARLY">Yearly</SelectItem>
                              </SelectContent>
                            </Select>
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`billingIntervals.${index}.amount`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="Amount"
                              value={field.value?.toString() ?? ""}
                              onChange={(e) => {
                                const v = e.target.value;
                                field.onChange(
                                  v === "" ? undefined : Number(v)
                                );
                              }}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name={`billingIntervals.${index}.discount`}
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <Input
                              type="number"
                              placeholder="Discount"
                              value={field.value?.toString() ?? ""}
                              onChange={(e) => {
                                const v = e.target.value;
                                field.onChange(
                                  v === "" ? undefined : Number(v)
                                );
                              }}
                            />
                          </FormControl>
                        </FormItem>
                      )}
                    />
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={() => remove(index)}
                      >
                        Remove
                      </Button>
                    )}
                  </div>
                ))}

                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    append({
                      interval: "MONTHLY",
                      amount: undefined,
                      discount: undefined,
                    })
                  }
                >
                  + Add Interval
                </Button>
              </div>

              {/* Trial Period */}
              <FormField
                control={form.control}
                name="trialPeriodDays"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-4">
                      Trial Period {[...mandatory]}
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(Number(e.target.value))}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Active */}
              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-4">
                    <FormLabel className="mr-16">Active</FormLabel>
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button type="submit">
                  {isAdding ? "Add Plan" : "Save changes"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <EditDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        isAdding={isAdding}
        handleConfirm={handleConfirm}
      />
    </>
  );
}
