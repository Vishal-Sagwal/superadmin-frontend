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
import { userSchema } from "@/validations";
import type { TUser } from "@/types/admin";

interface ModalProps {
  openModal: boolean;
  isAdding: boolean;
  currentPage?: number;
  values?: TUser;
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
  const [formData, setFormData] = useState<TUser>(Object);

  const form = useForm<z.infer<typeof userSchema>>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      id: undefined,
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      // mobile_no: "",
      isActive: true,
      designation_id: 0,
    },
  });

  const { data: designations } = useGetAllApi("/admin/roles", "designations", {
    sortBy: "name",
    sortOrder: "asc",
  });

  const { mutate: addUser } = useAddApi("/admin/users/create-user", {
    onSuccess: (data) => {
      alert(data?.data.message || "User added successfully!");
      form.reset();
      setOpenModal(false);
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed to add user!");
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });

  const { mutate: editUser } = useEditApi<TUser>("/admin/users", {
    onSuccess: (data) => {
      alert(data?.data.message || "User Updated successfully!");
      setOpenModal(false);
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed To Update User!");
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({
        queryKey: ["users"],
      });
    },
  });

  useEffect(() => {
    if (!isAdding) {
      form.reset({
        ...values,
        // password: "password",
        isActive: !!values?.isActive,
      });
    } else {
      form.reset({
        id: undefined,
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        // mobile_no: "",
        isActive: true,
        designation_id: 0,
      });
    }
  }, [isAdding, form, values]);

  async function handleConfirm() {
    if (isAdding) {
      addUser(formData);
    } else {
      editUser(formData);
    }
    setIsDialogOpen(false);
  }

  function onSubmit(values: z.infer<typeof userSchema>) {
    setFormData(values);
    setIsDialogOpen(true);
  }

  return (
    <>
      <Dialog open={openModal} onOpenChange={() => setOpenModal(false)}>
        <DialogContent className="">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <DialogHeader>
                <DialogTitle>{isAdding ? "Add User" : "Edit User"}</DialogTitle>
              </DialogHeader>
              <DialogDescription />
              {/* User Type Dropdown */}

              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-3 whitespace-nowrap">
                      First Name {[...mandatory]}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full flex">
                        <Input placeholder="Your first name" {...field} />
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-3 whitespace-nowrap">
                      Last Name {[...mandatory]}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full flex">
                        <Input placeholder="Your last name" {...field} />
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-11">
                      Email {[...mandatory]}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full">
                        <Input
                          placeholder="example@gmail.com"
                          {...field}
                          type="email"
                        />
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className={isAdding ? "mr-5" : "mr-9"}>
                      Password {isAdding && [...mandatory]}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full">
                        <Input
                          placeholder="Create password"
                          type="password"
                          {...field}
                          disabled={!isAdding}
                          defaultValue={isAdding ? "" : "password"}
                        />
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              {/*<FormField
                control={form.control}
                name="mobile_no"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-3 whitespace-nowrap">
                      Mobile No. {[...mandatory]}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full flex">
                        <Input
                          placeholder="Your phone"
                          {...field}
                          maxLength={11}
                          onKeyUp={(e) => {
                            if (!/[0-9]/.test(e.key)) {
                              e.preventDefault();
                            }
                          }}
                        />
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />*/}
              <FormField
                control={form.control}
                name="designation_id"
                render={({ field }) => (
                  <FormItem className="flex items-center">
                    <FormLabel className="mr-1">
                      Designation {[...mandatory]}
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
                            <SelectValue placeholder="Select a designation" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectGroup>
                              {designations?.data.records.map(
                                (designation: { name: string; id: number }) => (
                                  <SelectItem
                                    value={designation.id.toString()}
                                    key={designation.id}
                                  >
                                    {designation.name}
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
                  {isAdding ? "Add User" : "Save changes"}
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
