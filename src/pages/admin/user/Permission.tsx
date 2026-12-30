import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAddApi, useGetAllApi } from "@/hooks/use-api";
import { useQueryClient } from "@tanstack/react-query";
import type { TModule, TUser } from "@/types/admin";
import { useEffect } from "react";
import { permissionSchema } from "@/validations";

interface ModalProps {
  openResetModal: boolean;
  setOpenResetModal: (open: boolean) => void;
  values?: TUser;
}

const formSchema = z.object({
  userId: z.number().optional(),
  permissions: z.array(permissionSchema),
});

export function Permission({
  openResetModal: openModal,
  setOpenResetModal: setOpenModal,
  values: userData,
}: ModalProps) {
  const queryClient = useQueryClient();
  const { data: modules } = useGetAllApi("/admin/modules", "modules");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userId: undefined,
      permissions: [],
    },
  });

  const { mutate: addPermissions } = useAddApi(
    "/admin/user-module-permissions/assign",
    {
      onSuccess: (data) => {
        alert(data?.data.message || "User added successfully!");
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
    }
  );

  useEffect(() => {
    const permissions = modules?.data.records.map((module: TModule) => {
      const user = userData?.permissions?.find(
        (p) => p?.moduleId === module?.id
      );
      return {
        moduleId: module?.id,
        canCreate: user?.canCreate || false,
        canRead: user?.canRead || false,
        canUpdate: user?.canUpdate || false,
        canDelete: user?.canDelete || false,
      };
    });

    form.reset({ ...userData, userId: userData?.id, permissions });
  }, [userData, form, modules, openModal]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    addPermissions({ ...values, userId: userData?.id });
  }

  return (
    <Dialog open={openModal} onOpenChange={() => setOpenModal(false)}>
      <DialogContent className="sm:max-w-[425px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            <DialogHeader>
              <DialogTitle>Permissions</DialogTitle>
            </DialogHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-bold">Program</TableHead>
                  <TableHead>Create</TableHead>
                  <TableHead>Read</TableHead>
                  <TableHead>Update</TableHead>
                  <TableHead>Delete</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {modules?.data.records.map((module: TModule, index: number) => (
                  <TableRow key={module.id}>
                    <TableCell>{module.name}</TableCell>
                    <TableCell>
                      <FormField
                        control={form.control}
                        name={`permissions.${index}.canCreate`}
                        render={({ field }) => (
                          <FormItem className="flex items-center gap-2">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={(checked) =>
                                  field.onChange(!!checked)
                                }
                              />
                            </FormControl>
                            {/*<FormLabel>Create</FormLabel>*/}
                          </FormItem>
                        )}
                      />
                    </TableCell>
                    <TableCell>
                      <FormField
                        control={form.control}
                        name={`permissions.${index}.canRead`}
                        render={({ field }) => (
                          <FormItem className="flex items-center gap-2">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={(checked) =>
                                  field.onChange(!!checked)
                                }
                              />
                            </FormControl>
                            {/*<FormLabel>Read</FormLabel>*/}
                          </FormItem>
                        )}
                      />
                    </TableCell>
                    <TableCell>
                      <FormField
                        control={form.control}
                        name={`permissions.${index}.canUpdate`}
                        render={({ field }) => (
                          <FormItem className="flex items-center gap-2">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={(checked) =>
                                  field.onChange(!!checked)
                                }
                              />
                            </FormControl>
                            {/*<FormLabel>Update</FormLabel>*/}
                          </FormItem>
                        )}
                      />
                    </TableCell>
                    <TableCell>
                      <FormField
                        control={form.control}
                        name={`permissions.${index}.canDelete`}
                        render={({ field }) => (
                          <FormItem className="flex items-center gap-2">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={(checked) =>
                                  field.onChange(!!checked)
                                }
                              />
                            </FormControl>
                            {/*<FormLabel>Delete</FormLabel>*/}
                          </FormItem>
                        )}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <DialogFooter>
              <Button type="submit" className="font-semibold">
                Submit
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
