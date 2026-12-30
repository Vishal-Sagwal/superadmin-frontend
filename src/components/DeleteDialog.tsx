import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import mandatory from "@/utils/mandatory";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  handleDelete: () => void;
  withRemarks?: boolean;
  customMsg?: string;
  setDeleteRemarks?: (deleteRemarks: string) => void;
};

const defaultMsg = "Are you sure, you want to delete this record?";

function DeleteDialog({
  open,
  onOpenChange,
  handleDelete,
  withRemarks = false,
  customMsg = defaultMsg,
  setDeleteRemarks,
}: Props) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="w-96">
        <AlertDialogHeader>
          <AlertDialogTitle />
          <AlertDialogDescription className="text-black text-base">
            {customMsg}
          </AlertDialogDescription>
          {withRemarks && (
            <>
              <Label>Remarks {...mandatory}</Label>
              <Textarea
                onChange={(e) => {
                  if (setDeleteRemarks) setDeleteRemarks(e.target.value);
                }}
              />
            </>
          )}
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            className="text-white bg-green-500 hover:bg-green-600 hover:text-white"
            onClick={handleDelete}
          >
            OK
          </AlertDialogCancel>
          <AlertDialogAction
            className="text-white bg-red-500 hover:bg-red-600"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default DeleteDialog;
