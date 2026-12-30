// ClientEditModal.tsx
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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import EditDialog from "@/components/EditDialog";
import { Checkbox } from "@/components/ui/checkbox";
import { addDays, format } from "date-fns";
import { clientSchema } from "@/validations";
import type { TClient } from "@/types/admin";
import { PlanDetailsDrawer } from "./PlanDetailsDrawer";
import { Eye } from "lucide-react";

const defaultValues = {
  name: "",
  organizationName: "",
  domain: "",
  email: "",
  phone: "",
  avatar: "",
  planId: undefined,
  planDetailValue: "",
  trialPeriodDays: 0,
  isTrialExpired: false,
  paymentDone: false,
  startDate: "",
  ActualStartDate: "",
  ActualEndDate: "",
  isActive: true,
  extendPlanExpireDate:'',
};

interface ModalProps {
  openModal: boolean;
  isAdding: boolean;
  values?: TClient;
  setOpenModal: (open: boolean) => void;
}

// Extend the schema to include the new field
const extendedClientSchema = clientSchema.extend({
  planDetailValue: z.string().optional(),
});

export function ClientEditModal({
  values,
  openModal,
  setOpenModal,
  isAdding,
}: ModalProps) {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [showPlanDetails, setShowPlanDetails] = useState(false);
  const [formData, setFormData] = useState<any>({});
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [billingIntervalField, setBillingIntervalField] = useState({});
  const [selectedPlanId, setSelectedPlanId] = useState<number | null>(null);
  const [calculatedDates] = useState<{
    startDate: Date | null;
    endDate: Date | null;
    trialPeriodDays: number;
  }>({
    startDate: null,
    endDate: null,
    trialPeriodDays: 0,
  });

  // Fetch plans with features
  const { data: plansData } = useGetAllApi("/admin/plans/get-plan", "plans", {
    includeFeatures: true,
  });

  const { data: planDetailsData, isLoading: planDetailsLoading } = useGetAllApi(
    `/admin/plans/get-plan/${selectedPlanId}`,
    "plan-details",
    {},
    selectedPlanId !== null
  );

  const plans = plansData?.data?.records || [];

  const form = useForm<z.infer<typeof extendedClientSchema>>({
    resolver: zodResolver(extendedClientSchema),
    defaultValues,
  });

  const handleModalClose = () => {
    form.reset(defaultValues);
    form.reset();
    setOpenModal(false);
    setSelectedPlanId(null);
  };

  const { mutate: addClient } = useAddApi("/admin/clients/create-client", {
    onSuccess: (data) => {
      alert(data?.data.message || "Client added successfully!");
      form.reset();
      setIsDialogOpen(false);
      handleModalClose();
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed to add client!");
      setIsDialogOpen(false);
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({
        queryKey: ["clients"],
      });
    },
  });

  const { mutate: editClient } = useEditApi<TClient>("/admin/clients", {
    onSuccess: (data) => {
      alert(data?.data.message || "Client Updated successfully!");
      setIsDialogOpen(false);
      handleModalClose();
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed To Update Client!");
      setIsDialogOpen(false);
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({
        queryKey: ["clients"],
      });
    },
  });

  const { mutate: fetchPlanBilling } = useAddApi(
    "admin/plans/get-plandetails",
    {
      onSuccess: (data) => {
        setBillingIntervalField(data.data.data);
      },
      onError: (error: any) => {
        alert(error?.response.data.message || "Failed to add client!");
        setIsDialogOpen(false);
      },
      onSettled: async () => {
        return await queryClient.invalidateQueries({
          queryKey: ["clients-billing-details"],
        });
      },
    }
  );

  // Handle plan selection
  const handlePlanChange = (planId: string) => {
    const plan = plans.find((p: any) => p.id === parseInt(planId));
    setSelectedPlan(plan);
    setSelectedPlanId(parseInt(planId));
    form.setValue("planDetailValue", "");
  };

  // Show plan details
  const handleShowPlanDetails = async () => {
    const billingInterval = form.getValues("planDetailValue");

    if (!selectedPlan || !billingInterval) {
      alert("Please select plan and billing interval");
      return;
    }

    try {
      const response = await fetchPlanBilling({
        planId: selectedPlan.id,
        selectedBillingInterval: billingInterval,
      });

      // OPTIONAL: store response in state
      // setPlanBillingData(response.data);
      console.log("Fetched plan billing data:", response);

      setShowPlanDetails(true);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!isAdding && values) {
      const plan = plans.find((p: any) => p.id === values.planId);
      setSelectedPlan(plan || null);
      if (values.planId) {
        setSelectedPlanId(values.planId);
      }
      form.reset({
        ...values,
        planId: values.planId || undefined,
        // 🔥 IMPORTANT FIX
        planDetailValue: (values as any).selectedBillingCycle || "",
        startDate: values.startDate || format(new Date(), "yyyy-MM-dd"),
        ActualStartDate:
          values.ActualStartDate || format(new Date(), "yyyy-MM-dd"),
        ActualEndDate:
          values.ActualEndDate || format(addDays(new Date(), 30), "yyyy-MM-dd"),
      });
    }
  }, [isAdding, values]);

  const  onSubmit = (values: z.infer<typeof extendedClientSchema>) => {
    setFormData(values);
    setIsDialogOpen(true);
  }

  async function handleConfirm() {
    const {
      plan, // ❌ remove
      createdAt, // ❌ remove
      updatedAt, // ❌ remove
      paymentDone,
      planDetailValue,
      startDate,
      ActualStartDate,
      ActualEndDate,
      avatar, // UI-only
      ...rest
    } = formData;

    const payload = {
      ...rest,
      selectedBillingCycle: planDetailValue, // ✅ backend expects this
    };
    if (isAdding) {
      addClient(payload);
    } else {
      editClient(payload);
    }

    setIsDialogOpen(false);
  }

  useEffect(() => {
    if (
      !isAdding &&
      (values as any)?.selectedBillingCycle &&
      planDetailsData?.data?.billingIntervals?.length
    ) {
      form.setValue("planDetailValue", (values as any).selectedBillingCycle, {
        shouldDirty: false,
      });
    }
  }, [planDetailsData, values, isAdding]);

  return (
    <>
      <Dialog open={openModal} onOpenChange={() => handleModalClose()}>
        <DialogContent className="min-w-2xl max-w-2xl max-h-[90vh] overflow-y-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <DialogHeader>
                <DialogTitle>
                  {isAdding ? "Add Client" : "Edit Client"}
                </DialogTitle>
              </DialogHeader>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name {[...mandatory]}</FormLabel>
                      <FormControl>
                        <Input placeholder="Client name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* Organization Name */}
                <FormField
                  control={form.control}
                  name="organizationName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Organization {[...mandatory]}</FormLabel>
                      <FormControl>
                        <Input placeholder="Organization name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Domain */}
                <FormField
                  control={form.control}
                  name="domain"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Domain</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="example.com"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(e.target.value || null)
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* Phone */}
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="enter mobile number"
                          {...field}
                          value={field.value ?? ""}
                          onChange={(e) =>
                            field.onChange(e.target.value || null)
                          }
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* Email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email {[...mandatory]}</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="client@example.com"
                          {...field}
                          type="email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {/* Password */}
                {isAdding && (
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Password {isAdding && [...mandatory]}
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter password"
                            type="password"
                            {...field}
                            value={field.value ?? ""}
                            onChange={(e) =>
                              field.onChange(e.target.value || null)
                            }
                            disabled={!isAdding}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                {/* Plan Selection with View Button */}
                <div className="space-y-2">
                  <FormField
                    control={form.control}
                    name="planId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Plan {[...mandatory]}</FormLabel>

                        <Select
                          onValueChange={(value) => {
                            field.onChange(Number(value));
                            handlePlanChange(value);
                          }}
                          value={field.value?.toString() || ""}
                        >
                          <FormControl>
                            <SelectTrigger className="w-full">
                              <SelectValue placeholder="Select a plan" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectGroup>
                              {plans.map((plan: any) => (
                                <SelectItem
                                  value={plan.id.toString()}
                                  key={plan.id}
                                >
                                  <div className="flex flex-col">
                                    <span>{plan.name}</span>
                                    {/* <span className="text-xs text-gray-500">
                                        ₹{plan.unitAmount}
                                      </span> */}
                                  </div>
                                </SelectItem>
                              ))}
                            </SelectGroup>
                          </SelectContent>
                        </Select>

                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* New Dropdown - Plan Details */}
                <div className="space-y-4 mt-2">
                  <FormField
                    control={form.control}
                    name="planDetailValue"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Plan Details</FormLabel>
                        <div className="flex gap-2">
                          <Select
                            value={field.value || ""}
                            onValueChange={field.onChange}
                            disabled={
                              !selectedPlan ||
                              planDetailsLoading ||
                              !planDetailsData?.data?.billingIntervals?.length
                            }
                          >
                            <FormControl>
                              <SelectTrigger className="w-full">
                                <SelectValue
                                  placeholder={
                                    planDetailsLoading
                                      ? "Loading..."
                                      : !selectedPlan
                                        ? "Select a plan first"
                                        : "Select billing interval"
                                  }
                                />
                              </SelectTrigger>
                            </FormControl>

                            <SelectContent>
                              <SelectGroup>
                                {planDetailsData?.data?.billingIntervals?.map(
                                  (item: any, index: number) => (
                                    <SelectItem
                                      key={index}
                                      value={`${item.interval}`}
                                    >
                                      {item.interval} - {item.amount}{" "}
                                      {planDetailsData?.data?.currency}
                                    </SelectItem>
                                  )
                                )}
                              </SelectGroup>
                            </SelectContent>
                          </Select>

                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={handleShowPlanDetails}
                            disabled={
                              !selectedPlan || !form.watch("planDetailValue")
                            }
                            title="View plan details"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                {!isAdding && (
                              <div className="space-y-4 mt-2">
                  <FormField
                    control={form.control}
                    name="extendPlanExpireDate"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>
                          Extend Plan Expire Date {isAdding && [...mandatory]}
                        </FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Enter date"
                            type="date"
                            {...field}
                            value={field.value ?? ""}
                            onChange={(e) =>
                              field.onChange(e.target.value || null)
                            }
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  </div>
                )}

                {/* Payment Type */}
                {/* <FormField
                  control={form.control}
                  name="paymentDone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Payment Type {[...mandatory]}</FormLabel>
                      <Select
                        onValueChange={(value) => {
                          const paymentDone = value === "paid";
                          field.onChange(paymentDone);
                          if (selectedPlan) {
                            calculateDates(selectedPlan, paymentDone);
                          }
                        }}
                        value={field.value ? "paid" : "trial"}
                      >
                        <FormControl>
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select payment type" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="trial">Trial Only</SelectItem>
                          <SelectItem value="paid">Paid</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                /> */}
                {/* Active Status */}
                <FormField
                  control={form.control}
                  name="isActive"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0 my-6">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>Active</FormLabel>
                      </div>
                    </FormItem>
                  )}
                />
              </div>

              <DialogFooter>
                <Button type="submit" className="cursor-pointer">
                  {isAdding ? "Add Client" : "Save Changes"}
                </Button>
              </DialogFooter>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      {/* Plan Details Drawer */}
      <PlanDetailsDrawer
        open={showPlanDetails}
        onOpenChange={setShowPlanDetails}
        plan={billingIntervalField}
        // paymentDone={form.getValues("paymentDone")}
        trialPeriodDays={calculatedDates.trialPeriodDays}
        startDate={calculatedDates.startDate || undefined}
        endDate={calculatedDates.endDate || undefined}
      />

      <EditDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        isAdding={isAdding}
        handleConfirm={handleConfirm}
      />
    </>
  );
}
