import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import mandatory from "@/utils/mandatory";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isAdding: boolean;
  handleConfirm: () => void;
  withRemarks?: boolean;
  setUpdateRemarks?: (updateRemarks: string) => void;
  isLoading?: boolean;
};

function EditDialog({
  open,
  onOpenChange,
  isAdding,
  handleConfirm,
  withRemarks = false,
  setUpdateRemarks,
  isLoading,
}: Props) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle />
          <DialogDescription className="text-black text-base">
            Are you sure you want to{" "}
            {isAdding ? "add this record?" : "update this record?"}
          </DialogDescription>
        </DialogHeader>
        {withRemarks && (
          <>
            <Label>Remarks {...mandatory}</Label>
            <Textarea
              onChange={(e) => {
                if (setUpdateRemarks) setUpdateRemarks(e.target.value);
              }}
            />
          </>
        )}
        <DialogFooter>
          <Button
            className="text-white bg-green-500 hover:bg-green-600 hover:text-white"
            onClick={handleConfirm}
            disabled={isLoading}
          >
            {isLoading ? "Please wait..." : "OK"}
          </Button>
          <Button
            onClick={() => onOpenChange(false)}
            className="text-white bg-red-500 hover:bg-red-600 hover:text-white"
          >
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default EditDialog;
