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
import { emailTemplateSchema } from "@/validations";
import type { TEmailTemplate } from "@/types/admin";
import { Editor as TiptapEditor } from "@/components/tiptap/Editor";

interface ModalProps {
  openModal: boolean;
  isAdding: boolean;
  currentPage?: number;
  values?: TEmailTemplate;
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
  const [formData, setFormData] = useState<TEmailTemplate>(Object);

  const form = useForm<z.infer<typeof emailTemplateSchema>>({
    resolver: zodResolver(emailTemplateSchema),
    defaultValues: {
      id: undefined,
      name: "",
      subject: "",
      body: "",
    },
  });

  const { mutate: addTemplate } = useAddApi("/email/templates", {
    onSuccess: (data) => {
      alert(data?.data.message || "Email Template added successfully!");
      form.reset();
      setOpenModal(false);
    },
    onError: (error: any) => {
      alert(error?.response.data.message || "Failed to add Email Template!");
    },
    onSettled: async () => {
      return await queryClient.invalidateQueries({
        queryKey: ["templates"],
      });
    },
  });

  const { mutate: editTemplate } = useEditApi<TEmailTemplate>(
    "/email/templates",
    {
      onSuccess: (data) => {
        alert(data?.data.message || "Email Template Updated successfully!");
        setOpenModal(false);
      },
      onError: (error: any) => {
        alert(
          error?.response.data.message || "Failed To Update Email Template!"
        );
      },
      onSettled: async () => {
        return await queryClient.invalidateQueries({
          queryKey: ["templates"],
        });
      },
    }
  );

  useEffect(() => {
    if (!isAdding) {
      form.reset(values);
    } else {
      form.reset({
        id: undefined,
        name: "",
        subject: "",
        body: "",
      });
    }
  }, [isAdding, form, values]);

  async function handleConfirm() {
    if (isAdding) {
      addTemplate(formData);
    } else {
      editTemplate(formData);
    }
    setIsDialogOpen(false);
  }

  function onSubmit(values: z.infer<typeof emailTemplateSchema>) {
    setFormData(values);
    setIsDialogOpen(true);
  }

  return (
    <>
      <Dialog open={openModal} onOpenChange={() => setOpenModal(false)}>
        <DialogContent className="min-w-[650px] max-h-[700px] overflow-y-auto">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
              <DialogHeader>
                <DialogTitle>
                  {isAdding ? "Add Template" : "Edit Template"}
                </DialogTitle>
              </DialogHeader>
              <DialogDescription />
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="flex flex-col items-start">
                    <FormLabel className="whitespace-nowrap">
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
                name="subject"
                render={({ field }) => (
                  <FormItem className="flex flex-col items-start">
                    <FormLabel className="whitespace-nowrap">
                      Subject {mandatory}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full flex">
                        <Input placeholder="Enter subject" {...field} />
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="body"
                render={({ field }) => (
                  <FormItem className="flex flex-col items-start">
                    <FormLabel className="whitespace-nowrap">
                      Body {mandatory}
                    </FormLabel>
                    <div className="flex flex-col w-full">
                      <FormControl className="w-full flex">
                        <TiptapEditor
                          content={field.value}
                          setContent={(value) => field.onChange(value)}
                        />
                      </FormControl>
                      <FormMessage className="text-[0.7rem]" />
                    </div>
                  </FormItem>
                )}
              />
              <DialogFooter>
                <Button type="submit">
                  {isAdding ? "Add Template" : "Save changes"}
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
