"use client";
import { useTransition, useState, useCallback } from "react";
import { toast } from "sonner";

import { SubscriberFormValues } from "@/form-schemas/subscriber";
import { createSubscriber, deleteSubscriber } from "@/actions/subscriber";

export function useSubscriberActions() {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleting, startDeletingTransition] = useTransition();

  const handleSubscriberDelete = useCallback((id: string) => {
    setDeletingId(id);
    startDeletingTransition(async () => {
      const result = await deleteSubscriber(id);
      if (result.error) {
        toast.error("Error!", {
          description: result.msg,
          action: {
            label: "Close",
            onClick: () => console.log("Undo"),
          },
        });
        return;
      }

      toast.success("Success!", {
        description: result.msg,
        action: {
          label: "Close",
          onClick: () => console.log("Undo"),
        },
      });
      setDeletingId(null);
    });
  }, []);

  const [isCreating, startCreatingTransition] = useTransition();
  const handleSubscriberCreate = useCallback(
    async (
      values: SubscriberFormValues,    
      options: {
        resetForm: () => void;
      }
    ) => {
      const { resetForm } = options;

      startCreatingTransition(async () => {
        const result = await createSubscriber(values);

        // If there is an error, then show the error and stop the process
        if (result.error) {
          toast.error("Error!", {
            description: result.msg,
            action: {
              label: "Close",
              onClick: () => console.log("Undo"),
            },
          });
          return;
        }

        // If there is no error, then show the success message and reset the form
        toast.success("Success!", {
          description: result.msg,
          action: {
            label: "Close",
            onClick: () => console.log("Undo"),
          },
        });

        // Reset the form and close modal
        resetForm();
      });
    },
    []
  );

  return {
    deletingId,
    isDeleting,
    handleSubscriberDelete,
    isCreating,
    handleSubscriberCreate,
  };
}