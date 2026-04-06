"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { deleteExperienceAction } from "@/app/admin/experiences/actions";
import { useRouter } from "next/navigation";

export default function DeleteExperienceButton({
  experienceId,
}: {
  experienceId: number;
}) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this experience?")) {
      startTransition(async () => {
        const result = await deleteExperienceAction(experienceId);
        if (result.success) {
          router.refresh();
        } else {
          alert("Failed to delete experience");
        }
      });
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      className="flex-1 border-red-900/50 text-red-500 hover:bg-red-900/30 hover:text-red-400"
      onClick={handleDelete}
      disabled={isPending}
      type="button"
    >
      <Trash size={14} className="mr-2" />
      {isPending ? "Deleting..." : "Delete"}
    </Button>
  );
}
