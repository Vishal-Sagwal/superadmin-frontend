import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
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
import mandatory from "@/utils/mandatory";
import { config } from "@/api/client";

interface ModalProps {
  openResetModal: boolean;
  setOpenResetModal: (open: boolean) => void;
  userId?: number;
}

const formSchema = z.object({
  id: z.number().optional(),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters." }),
});

export function ResetPassword({
  openResetModal: openModal,
  setOpenResetModal: setOpenModal,
  userId,
}: ModalProps) {
  // const [resetPassword] = useResetPasswordMutation();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      id: undefined,
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      const response = await fetch(
        `${config.apiBaseUrl}/admin/user/resetPassword`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ ...values, id: userId }),
        }
      );

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.message);
      }
      alert(data.message);
      setOpenModal(false);
    } catch (error: any) {
      console.error("Failed to update:", error);
      alert(error.message);
    }
  }

  return (
    <Dialog open={openModal} onOpenChange={() => setOpenModal(false)}>
      <DialogContent className="sm:max-w-[425px]">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">
            <DialogHeader>
              <DialogTitle>Reset Password</DialogTitle>
            </DialogHeader>
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between">
                  <FormLabel>Password {[...mandatory]}</FormLabel>
                  <div className="flex flex-col">
                    <FormControl className="w-[250px]">
                      <Input
                        placeholder="New password"
                        type="password"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage className="text-[0.7rem]" />
                  </div>
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit" className="font-semibold">
                Reset
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
