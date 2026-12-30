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
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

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
import { termsPolicySchema } from "@/validations";
import type { TTermsPolicy } from "@/types/admin";
import { toast } from "react-toastify";

interface ModalProps {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  values?: TTermsPolicy | any;
  isAdding?: boolean;
}

export function TermsPolicyModal({
  openModal,
  setOpenModal,
  values,
  isAdding = false,
}: ModalProps) {
  const queryClient = useQueryClient();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState<TTermsPolicy | null>(null);

  /* ---------------- API Hooks ---------------- */

  const { mutate: addPolicy } = useAddApi<TTermsPolicy>(
    "/terms-policy/create",
    {
      onSuccess: (res) => {
        toast.success(res?.data?.message || "Policy added successfully");
        form.reset();
      },
      onError: (err: any) => {
        toast.error(err?.response?.data?.message || "Add failed");
      },
      onSettled: async () => {
        await queryClient.invalidateQueries({
          queryKey: ["getTermsPolicies"],
        });
      },
    }
  );

  const { mutate: editPolicy } = useEditApi<TTermsPolicy>(
    "/terms-policy/update",
    {
      onSuccess: (res) => {
        alert(res?.data?.message || "Policy updated successfully");
      },
      onError: (err: any) => {
        alert(err?.response?.data?.message || "Update failed");
      },
      onSettled: async () => {
        await queryClient.invalidateQueries({
          queryKey: ["getTermsPolicies"],
        });
      },
    }
  );

  /* ---------------- Form ---------------- */

  const form = useForm<z.infer<typeof termsPolicySchema>>({
    resolver: zodResolver(termsPolicySchema),
    defaultValues: {
      policyCode: "",
      title: "",
      category: "",
      content: "",
      isActive: true,
      createdBy: '',
    },
  });

  useEffect(() => {
    if (!isAdding && values) {
      form.reset(values);
    } else {
      form.reset({
        policyCode: "",
        title: "",
        category: "",
        content: "",
        isActive: true,
        createdBy: '',
      });
    }
  }, [values, isAdding, form]);

  /* ---------------- Handlers ---------------- */

  function onSubmit(values: z.infer<typeof termsPolicySchema>) {
    setFormData(values);
    setIsDialogOpen(true);
  }

  function handleConfirm() {
    if (!formData) return;

    if (isAdding) {
      addPolicy(formData);
    } else {
      editPolicy(formData);
    }

    setIsDialogOpen(false);
    setOpenModal(false);
  }

  /* ---------------- UI ---------------- */

  return (
    <>
      <Dialog open={openModal} onOpenChange={() => setOpenModal(false)}>
        <DialogContent className="sm:max-w-[520px]">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <DialogHeader>
                <DialogTitle>
                  {isAdding ? "Add Terms & Policy" : "Edit Terms & Policy"}
                </DialogTitle>
                <DialogDescription />
              </DialogHeader>

              {/* Policy Code */}
              <FormField
                control={form.control}
                name="policyCode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Policy Code {[...mandatory]}</FormLabel>
                    <FormControl>
                      <Input placeholder="TP-001" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Title */}
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title {[...mandatory]}</FormLabel>
                    <FormControl>
                      <Input placeholder="Privacy Policy" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Category */}
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category {[...mandatory]}</FormLabel>

                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                      </FormControl>

                      <SelectContent>
                        <SelectItem value="TERMS">Terms</SelectItem>
                        <SelectItem value="PRIVACY">Privacy</SelectItem>
                        <SelectItem value="REFUND">Refund</SelectItem>
                        <SelectItem value="PAYMENT">Payment</SelectItem>
                        <SelectItem value="LEGAL">Legal</SelectItem>
                      </SelectContent>
                    </Select>

                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Content */}
              <FormField
                control={form.control}
                name="content"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Content {[...mandatory]}</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={5}
                        placeholder="Enter full policy content..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Is Active */}
              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex items-center gap-3">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <FormLabel>Is Active</FormLabel>
                  </FormItem>
                )}
              />

              <DialogFooter>
                <Button type="submit" className="font-semibold">
                  {isAdding ? "Add Record" : "Save Changes"}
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
