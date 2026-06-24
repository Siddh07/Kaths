import React from "react";
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from "@/components/ui/alert-dialog"; // Adjust import paths as needed
import { LoaderCircle, Trash } from "lucide-react"; // Adjust import paths as needed

type DeleteAlertDialogProps = {
  triggerText?: string; // Text for the trigger button
  triggerIcon?: React.ReactNode; // Optional icon for the trigger
  title?: string; // Title for the alert dialog
  description?: string; // Description for the alert dialog
  confirmText?: string; // Text for the confirm button
  cancelText?: string; // Text for the cancel button
  onConfirm: () => void; // Function to call on confirmation
  className?: string; // Optional additional classes
  isPending?: boolean; // Optional flag to indicate pending state
  isOpen?: boolean; // Optional flag to control the open state
};

const DeleteAlertDialog: React.FC<DeleteAlertDialogProps> = ({ triggerText = "Delete", triggerIcon = <Trash size={16} />, title = "Are you absolutely sure?", description = "This action cannot be undone. This will permanently delete your data and remove it from our servers.", confirmText = "Continue", cancelText = "Cancel", onConfirm, className = "", isPending }) => {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild >
        <span className={`flex cursor-default select-none items-center gap-1 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors hover:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 text-red-500/90 ${className}`}>
          {triggerIcon}
          {triggerText}
        </span>
      </AlertDialogTrigger>
      <AlertDialogContent className="bg-white">
        <AlertDialogHeader>
          <AlertDialogTitle className=" text-red-500">{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>{cancelText}</AlertDialogCancel>

          <AlertDialogAction
            className="bg-red-500/90 hover:bg-red-500"
            onClick={onConfirm}>
            {isPending ? (
              <LoaderCircle
                size={16}
                className="animate-spin"
              />
            ) : (
              confirmText
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteAlertDialog;