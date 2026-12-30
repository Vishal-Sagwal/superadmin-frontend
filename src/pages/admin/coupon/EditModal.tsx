// import { Button } from "@/components/ui/button";
// import {
//   Dialog,
//   DialogContent,
//   DialogDescription,
//   DialogFooter,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { useQueryClient } from "@tanstack/react-query";
// import { useState, useEffect } from "react";
// import mandatory from "@/utils/mandatory";
// import { useAddApi, useEditApi, useGetAllApi } from "@/hooks/use-api";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import {
//   Select,
//   SelectContent,
//   SelectGroup,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import EditDialog from "@/components/EditDialog";
// import { Checkbox } from "@/components/ui/checkbox";
// import { couponSchema } from "@/validations";
// import type { TCoupon, TPlan } from "@/types/admin";
// import { MultiSelect } from "@/components/multi-select";
// import { Textarea } from "@/components/ui/textarea";
// import { format } from "date-fns";

// interface ModalProps {
//   openModal: boolean;
//   isAdding: boolean;
//   currentPage?: number;
//   values?: TCoupon;
//   setOpenModal: (open: boolean) => void;
// }

// export function EditModal({
//   values,
//   openModal,
//   setOpenModal,
//   isAdding,
// }: ModalProps) {
//   const queryClient = useQueryClient();
//   const [isDialogOpen, setIsDialogOpen] = useState(false);
//   const [formData, setFormData] = useState<TCoupon>(Object);

//   const form = useForm<z.infer<typeof couponSchema>>({
//     resolver: zodResolver(couponSchema),
//     defaultValues: {
//       id: undefined,
//       plans: [],
//       code: "",
//       name: "",
//       description: "",
//       discountType: "PERCENTAGE",
//       discountValue: 1,
//       minimumAmount: 1,
//       maximumDiscount: 1,
//       usageLimit: 1,
//       usageLimitPerUser: 1,
//       startDate: "",
//       endDate: "",
//       isActive: true,
//       // appliedTo: "SPECIFIC_PLANS",
//     },
//   });

//   const { data: plans } = useGetAllApi("/admin/plans/get-plan", "plans");
//   const planOptions = plans?.data?.records?.length
//     ? plans?.data.records.map((plan: TPlan) => ({
//         label: plan.name,
//         value: plan?.id?.toString(),
//       }))
//     : [];

//   const { mutate: addCoupon } = useAddApi("/admin/plans/create-coupon", {
//     onSuccess: (data) => {
//       alert(data?.data.message || "Coupon added successfully!");
//       form.reset();
//       setOpenModal(false);
//     },
//     onError: (error: any) => {
//       alert(error?.response.data.message || "Failed to add Coupon!");
//     },
//     onSettled: async () => {
//       return await queryClient.invalidateQueries({
//         queryKey: ["coupons"],
//       });
//     },
//   });

//   const { mutate: editUser } = useEditApi<TCoupon>(
//     "/admin/plans/update-coupons",
//     {
//       onSuccess: (data) => {
//         alert(data?.data.message || "Coupon Updated successfully!");
//         setOpenModal(false);
//       },
//       onError: (error: any) => {
//         alert(error?.response.data.message || "Failed To Update Coupon!");
//       },
//       onSettled: async () => {
//         return await queryClient.invalidateQueries({
//           queryKey: ["coupons"],
//         });
//       },
//     }
//   );

//   useEffect(() => {
//     if (!isAdding) {
//       const selectedPlans = values?.plans.map((plan) => plan.toString());
//       console.log(selectedPlans, "SELECTED PLANS");
//       console.log(values, "VALUES");
//       form.reset({
//         ...values,
//         startDate: values?.startDate
//           ? format(values?.startDate, "yyyy-MM-dd")
//           : "",
//         endDate: values?.endDate ? format(values?.endDate, "yyyy-MM-dd") : "",
//       });
//     } else {
//       form.reset({
//         id: undefined,
//         plans: [],
//         code: "",
//         name: "",
//         description: "",
//         discountType: "PERCENTAGE",
//         discountValue: 1,
//         minimumAmount: 1,
//         maximumDiscount: 1,
//         usageLimit: 1,
//         usageLimitPerUser: 1,
//         startDate: "",
//         endDate: "",
//         isActive: true,
//       });
//     }
//   }, [isAdding, form, values]);

//   async function handleConfirm() {
//     if (isAdding) {
//       addCoupon(formData);
//     } else {
//       editUser(formData);
//     }
//     setIsDialogOpen(false);
//   }

//   function onSubmit(values: z.infer<typeof couponSchema>) {
//     setFormData(values);
//     setIsDialogOpen(true);
//   }

//   return (
//     <>
//       <Dialog open={openModal} onOpenChange={() => setOpenModal(false)}>
//         <DialogContent className="min-w-[650px]">
//           <Form {...form}>
//             <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
//               <DialogHeader>
//                 <DialogTitle>
//                   {isAdding ? "Add Coupon" : "Edit Coupon"}
//                 </DialogTitle>
//               </DialogHeader>
//               <DialogDescription />

//               <FormField
//                 control={form.control}
//                 name="plans"
//                 render={({ field }) => (
//                   <FormItem className="flex items-center">
//                     <FormLabel className="mr-9 whitespace-no-wrap">
//                       Plan(s) {mandatory}
//                     </FormLabel>
//                     <div className="flex flex-col w-full">
//                       <FormControl className="w-full">
//                         <MultiSelect
//                           defaultValue={field.value.map((value) =>
//                             String(value)
//                           )}
//                           options={planOptions}
//                           onValueChange={(values) => {
//                             const selectedPlans = values.map((value) =>
//                               Number(value)
//                             );
//                             field.onChange(selectedPlans);
//                           }}
//                           value={field.value.map((value) => String(value))}
//                         >
//                           <SelectTrigger className="w-full">
//                             <SelectValue placeholder="Select a type" />
//                           </SelectTrigger>
//                           <SelectContent>
//                             <SelectGroup>
//                               <SelectItem value="PERCENTAGE">
//                                 Percentage
//                               </SelectItem>
//                               )
//                             </SelectGroup>
//                           </SelectContent>
//                         </MultiSelect>
//                       </FormControl>
//                       <FormMessage className="text-[0.7rem]" />
//                     </div>
//                   </FormItem>
//                 )}
//               />
//               <FormField
//                 control={form.control}
//                 name="description"
//                 render={({ field }) => (
//                   <FormItem className="flex items-center">
//                     <FormLabel className="mr-2 whitespace-nowrap">
//                       Description {mandatory}
//                     </FormLabel>
//                     <div className="flex flex-col w-full">
//                       <FormControl className="w-full flex">
//                         <Textarea placeholder="Enter description" {...field} />
//                       </FormControl>
//                       <FormMessage className="text-[0.7rem]" />
//                     </div>
//                   </FormItem>
//                 )}
//               />
//               <div className="grid grid-cols-2 gap-4">
//                 <FormField
//                   control={form.control}
//                   name="code"
//                   render={({ field }) => (
//                     <FormItem className="flex items-center">
//                       <FormLabel className="mr-11 whitespace-nowrap">
//                         Code {mandatory}
//                       </FormLabel>
//                       <div className="flex flex-col w-full">
//                         <FormControl className="w-full flex">
//                           <Input placeholder="Enter code" {...field} />
//                         </FormControl>
//                         <FormMessage className="text-[0.7rem]" />
//                       </div>
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name="name"
//                   render={({ field }) => (
//                     <FormItem className="flex items-center">
//                       <FormLabel className="mr-10 whitespace-nowrap">
//                         Name {[...mandatory]}
//                       </FormLabel>
//                       <div className="flex flex-col w-full">
//                         <FormControl className="w-full flex">
//                           <Input placeholder="Enter name" {...field} />
//                         </FormControl>
//                         <FormMessage className="text-[0.7rem]" />
//                       </div>
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name="discountType"
//                   render={({ field }) => (
//                     <FormItem className="flex items-center">
//                       <FormLabel className="mr-6">
//                         Discount Type {mandatory}
//                       </FormLabel>
//                       <div className="flex flex-col w-full">
//                         <FormControl className="w-full">
//                           <Select
//                             onValueChange={field.onChange}
//                             value={field.value}
//                           >
//                             <SelectTrigger className="w-full">
//                               <SelectValue placeholder="Select a type" />
//                             </SelectTrigger>
//                             <SelectContent>
//                               <SelectGroup>
//                                 <SelectItem value="PERCENTAGE">
//                                   Percentage
//                                 </SelectItem>
//                                 <SelectItem value="FIXED_AMOUNT">
//                                   Fixed Amount
//                                 </SelectItem>
//                                 <SelectItem value="FREE_TRIAL_EXTENSION">
//                                   Free Trial Extension
//                                 </SelectItem>
//                               </SelectGroup>
//                             </SelectContent>
//                           </Select>
//                         </FormControl>
//                         <FormMessage className="text-[0.7rem]" />
//                       </div>
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name="discountValue"
//                   render={({ field }) => (
//                     <FormItem className="flex items-center">
//                       <FormLabel className="mr-6">
//                         Discount Value {mandatory}
//                       </FormLabel>
//                       <div className="flex flex-col w-full">
//                         <FormControl className="w-full">
//                           <Input
//                             placeholder="Enter value"
//                             {...field}
//                             value={Number.isNaN(field.value) ? "" : field.value}
//                             onChange={(e) => {
//                               field.onChange(Number(e.target.value));
//                             }}
//                           />
//                         </FormControl>
//                         <FormMessage className="text-[0.7rem]" />
//                       </div>
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name="minimumAmount"
//                   render={({ field }) => (
//                     <FormItem className="flex items-center">
//                       <FormLabel className="mr-7">
//                         Min. Amount {mandatory}
//                       </FormLabel>
//                       <div className="flex flex-col w-full">
//                         <FormControl className="w-full">
//                           <Input
//                             placeholder="Enter min. amount"
//                             {...field}
//                             value={Number.isNaN(field.value) ? "" : field.value}
//                             onChange={(e) => {
//                               field.onChange(Number(e.target.value));
//                             }}
//                           />
//                         </FormControl>
//                         <FormMessage className="text-[0.7rem]" />
//                       </div>
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name="maximumDiscount"
//                   render={({ field }) => (
//                     <FormItem className="flex items-center">
//                       <FormLabel className="mr-6">
//                         Max. Discount {mandatory}
//                       </FormLabel>
//                       <div className="flex flex-col w-full">
//                         <FormControl className="w-full">
//                           <Input
//                             placeholder="Enter max. amount"
//                             {...field}
//                             value={Number.isNaN(field.value) ? "" : field.value}
//                             onChange={(e) => {
//                               field.onChange(Number(e.target.value));
//                             }}
//                           />
//                         </FormControl>
//                         <FormMessage className="text-[0.7rem]" />
//                       </div>
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name="usageLimit"
//                   render={({ field }) => (
//                     <FormItem className="flex items-center">
//                       <FormLabel className="mr-2 whitespace-nowrap">
//                         Usage Limit {mandatory}
//                       </FormLabel>
//                       <div className="flex flex-col w-full">
//                         <FormControl className="w-full flex">
//                           <Input
//                             placeholder="Enter limit"
//                             {...field}
//                             value={Number.isNaN(field.value) ? "" : field.value}
//                             onChange={(e) => {
//                               field.onChange(Number(e.target.value));
//                             }}
//                           />
//                         </FormControl>
//                         <FormMessage className="text-[0.7rem]" />
//                       </div>
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name="usageLimitPerUser"
//                   render={({ field }) => (
//                     <FormItem className="flex items-center">
//                       <FormLabel className="mr-1">
//                         Usage Limit Per User {mandatory}
//                       </FormLabel>
//                       <div className="flex flex-col w-full">
//                         <FormControl className="w-full flex">
//                           <Input
//                             placeholder="Enter limit per user"
//                             {...field}
//                             value={Number.isNaN(field.value) ? "" : field.value}
//                             onChange={(e) => {
//                               field.onChange(Number(e.target.value));
//                             }}
//                           />
//                         </FormControl>
//                         <FormMessage className="text-[0.7rem]" />
//                       </div>
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name="startDate"
//                   render={({ field }) => (
//                     <FormItem className="flex items-center">
//                       <FormLabel className="mr-5 whitespace-nowrap">
//                         Start Date {mandatory}
//                       </FormLabel>
//                       <div className="flex flex-col w-full">
//                         <FormControl className="w-full flex">
//                           <Input
//                             type="date"
//                             {...field}
//                             max={new Date().toISOString().split("T")[0]}
//                           />
//                         </FormControl>
//                         <FormMessage className="text-[0.7rem]" />
//                       </div>
//                     </FormItem>
//                   )}
//                 />
//                 <FormField
//                   control={form.control}
//                   name="endDate"
//                   render={({ field }) => (
//                     <FormItem className="flex items-center">
//                       <FormLabel className="mr-6 whitespace-nowrap">
//                         End Date {mandatory}
//                       </FormLabel>
//                       <div className="flex flex-col w-full">
//                         <FormControl className="w-full flex">
//                           <Input
//                             type="date"
//                             {...field}
//                             min={new Date().toISOString().split("T")[0]}
//                           />
//                         </FormControl>
//                         <FormMessage className="text-[0.7rem]" />
//                       </div>
//                     </FormItem>
//                   )}
//                 />
//               </div>
//               <FormField
//                 control={form.control}
//                 name="isActive"
//                 render={({ field }) => (
//                   <FormItem className="flex items-center space-x-4">
//                     <FormLabel className="mr-12">
//                       Active <span className="text-red-500">*</span>
//                     </FormLabel>

//                     <div className="flex flex-col">
//                       <FormControl>
//                         <Checkbox
//                           checked={field.value}
//                           onCheckedChange={(checked) => field.onChange(checked)}
//                         />
//                       </FormControl>
//                       <FormMessage className="text-[0.7rem]" />
//                     </div>
//                   </FormItem>
//                 )}
//               />
//               <DialogFooter>
//                 <Button type="submit">
//                   {isAdding ? "Add Coupon" : "Save changes"}
//                 </Button>
//               </DialogFooter>
//             </form>
//           </Form>
//         </DialogContent>
//       </Dialog>
//       <EditDialog
//         open={isDialogOpen}
//         onOpenChange={setIsDialogOpen}
//         isAdding={isAdding}
//         handleConfirm={handleConfirm}
//       />
//     </>
//   );
// }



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
import { couponSchema } from "@/validations";
import type { TCoupon, TPlan } from "@/types/admin";
import { MultiSelect } from "@/components/multi-select";
import { Textarea } from "@/components/ui/textarea";
import { format } from "date-fns";

interface ModalProps {
  openModal: boolean;
  isAdding: boolean;
  currentPage?: number;
  values?: TCoupon;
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
  const [formData, setFormData] = useState<TCoupon>(Object);

  const form = useForm<z.infer<typeof couponSchema>>({
    resolver: zodResolver(couponSchema),
    defaultValues: {
      id: undefined,
      plans: [],
      code: "",
      name: "",
      description: "",
      discountType: "PERCENTAGE",
      discountValue: 1,
      minimumAmount: 1,
      maximumDiscount: 1,
      usageLimit: 1,
      usageLimitPerUser: 1,
      startDate: "",
      endDate: "",
      isActive: true,
      // appliedTo: "SPECIFIC_PLANS",
    },
  });

  const { data: plans } = useGetAllApi("/admin/plans/get-plan", "plans");
  const planOptions = plans?.data?.records?.length
    ? plans?.data.records.map((plan: TPlan) => ({
        label: plan.name, 
        value: plan?.id?.toString(),
      }))
    : [];

  const { mutate: addCoupon } = useAddApi("/admin/plans/create-coupon", {
    onSuccess: (data) => {
      alert(data?.data.message || "Coupon added successfully!");
      form.reset();
      setOpenModal(false);
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed to add Coupon!");
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({
        queryKey: ["coupons"],
      });
    },
  });

  const { mutate: editUser } = useEditApi<TCoupon>(
    "/admin/plans/update-coupons",
    {
      onSuccess: (data) => {
        alert(data?.data.message || "Coupon Updated successfully!");
        setOpenModal(false);
      },
      onError: (error: any) => {
        alert(error?.response.data.message || "Failed To Update Coupon!");
      },
      onSettled: async () => {
        return await queryClient.invalidateQueries({
          queryKey: ["coupons"],
        });
      },
    }
  );

  useEffect(() => {
    if (!isAdding) {
      const selectedPlans = values?.plans.map((plan) => plan.toString());
      console.log(selectedPlans, "SELECTED PLANS");
      console.log(values, "VALUES");
      form.reset({
        ...values,
        startDate: values?.startDate
          ? format(values?.startDate, "yyyy-MM-dd")
          : "",
        endDate: values?.endDate ? format(values?.endDate, "yyyy-MM-dd") : "",
      });
    } else {
      form.reset({
        id: undefined,
        plans: [],
        code: "",
        name: "",
        description: "",
        discountType: "PERCENTAGE",
        discountValue: 1,
        minimumAmount: 1,
        maximumDiscount: 1,
        usageLimit: 1,
        usageLimitPerUser: 1,
        startDate: "",
        endDate: "",
        isActive: true,
      });
    }
  }, [isAdding, form, values]);

  async function handleConfirm() {
    if (isAdding) {
      addCoupon(formData);
    } else {
      editUser(formData);
    }
    setIsDialogOpen(false);
  }

  function onSubmit(values: z.infer<typeof couponSchema>) {
    setFormData(values);
    setIsDialogOpen(true);
  }

  return (
    <>
      <Dialog open={openModal} onOpenChange={() => setOpenModal(false)}>
        <DialogContent className="min-w-[650px]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <DialogHeader>
                <DialogTitle>
                  {isAdding ? "Add Coupon" : "Edit Coupon"}
                </DialogTitle>
              </DialogHeader>
              <DialogDescription />

              <FormField
                control={form.control}
                name="plans"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-9 whitespace-no-wrap">
                      Plan(s) {mandatory}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full">
                        <MultiSelect
                          defaultValue={field.value.map((value) =>
                            String(value)
                          )}
                          options={planOptions}
                          onValueChange={(values) => {
                            const selectedPlans = values.map((value) =>
                              Number(value)
                            );
                            field.onChange(selectedPlans);
                          }}
                          value={field.value.map((value) => String(value))}
                        >
                          <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select a type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              <SelectItem value="PERCENTAGE">
                                Percentage
                              </SelectItem>
                              )
                            </SelectGroup>
                          </SelectContent>
                        </MultiSelect>
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-2 whitespace-nowrap">
                      Description {mandatory}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full flex">
                        <Textarea placeholder="Enter description" {...field} />
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="code"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-11 whitespace-nowrap">
                        Code {mandatory}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full flex">
                          <Input placeholder="Enter code" {...field} />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-10 whitespace-nowrap">
                        Name {[...mandatory]}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full flex">
                          <Input placeholder="Enter name" {...field} />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="discountType"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-6">
                        Discount Type {mandatory}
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
                                <SelectItem value="PERCENTAGE">
                                  Percentage
                                </SelectItem>
                                <SelectItem value="FIXED_AMOUNT">
                                  Fixed Amount
                                </SelectItem>
                                <SelectItem value="FREE_TRIAL_EXTENSION">
                                  Free Trial Extension
                                </SelectItem>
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
                  name="discountValue"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-6">
                        Discount Value {mandatory}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full">
                          <Input
                            placeholder="Enter value"
                            {...field}
                            value={Number.isNaN(field.value) ? "" : field.value}
                            onChange={(e) => {
                              field.onChange(Number(e.target.value));
                            }}
                          />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="minimumAmount"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-7">
                        Min. Amount {mandatory}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full">
                          <Input
                            placeholder="Enter min. amount"
                            {...field}
                            value={Number.isNaN(field.value) ? "" : field.value}
                            onChange={(e) => {
                              field.onChange(Number(e.target.value));
                            }}
                          />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="maximumDiscount"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-6">
                        Max. Discount {mandatory}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full">
                          <Input
                            placeholder="Enter max. amount"
                            {...field}
                            value={Number.isNaN(field.value) ? "" : field.value}
                            onChange={(e) => {
                              field.onChange(Number(e.target.value));
                            }}
                          />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="usageLimit"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-2 whitespace-nowrap">
                        Usage Limit {mandatory}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full flex">
                          <Input
                            placeholder="Enter limit"
                            {...field}
                            value={Number.isNaN(field.value) ? "" : field.value}
                            onChange={(e) => {
                              field.onChange(Number(e.target.value));
                            }}
                          />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="usageLimitPerUser"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-1">
                        Usage Limit Per User {mandatory}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full flex">
                          <Input
                            placeholder="Enter limit per user"
                            {...field}
                            value={Number.isNaN(field.value) ? "" : field.value}
                            onChange={(e) => {
                              field.onChange(Number(e.target.value));
                            }}
                          />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-5 whitespace-nowrap">
                        Start Date {mandatory}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full flex">
                          <Input
                            type="date"
                            {...field}
                            max={new Date().toISOString().split("T")[0]}
                          />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="endDate"
                  render={({ field }) => (
                    <FormItem className="flex items-center">
                      <FormLabel className="mr-6 whitespace-nowrap">
                        End Date {mandatory}
                      </FormLabel>
                      <div className="flex flex-col w-full">
                        <FormControl className="w-full flex">
                          <Input
                            type="date"
                            {...field}
                            min={new Date().toISOString().split("T")[0]}
                          />
                        </FormControl>
                        <FormMessage className="text-[0.7rem]" />
                      </div>
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-4">
                    <FormLabel className="mr-12">
                      Active <span className="text-red-500">*</span>
                    </FormLabel>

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
                <Button type="submit">
                  {isAdding ? "Add Coupon" : "Save changes"}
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
