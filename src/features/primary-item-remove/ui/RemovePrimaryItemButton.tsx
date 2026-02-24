"use client";

import { X, Check } from "lucide-react";
import { Button } from "@/shared/ui";
import { usePrimaryItemsStore } from "@/entities/primary-item";

interface RemovePrimaryItemButtonProps {
  itemId: string;
}

export function RemovePrimaryItemButton({
  itemId,
}: RemovePrimaryItemButtonProps) {
  const removeItem = usePrimaryItemsStore((state) => state.removeItem);

  return (
    <div className="flex gap-2">
      <Button
        size="icon"
        variant="ghost"
        disabled
        className="h-8 w-8 text-green-600"
      >
        <Check className="h-4 w-4" />
      </Button>
      <Button
        size="icon"
        variant="ghost"
        onClick={() => removeItem(itemId)}
        className="h-8 w-8 text-destructive hover:text-destructive/90 cursor-pointer"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}
