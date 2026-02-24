"use client";

import { useState } from "react";
import { ChevronUp } from "lucide-react";
import { Button } from "@/shared/ui";
import { AddPrimaryItemForm } from "@/features/primary-item-add";
import { PrimaryItemsList } from "./PrimaryItemsList";

export function PrimaryItemsWidget() {
  return (
    <div className="w-full max-w-[740px] rounded-xl border bg-card p-4 md:p-6 shadow-sm">
      <div className="mb-4 md:mb-6 flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-semibold text-foreground">
          Primary Items
        </h2>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          disabled
        >
          <ChevronUp className="h-5 w-5 transition-transform" />
        </Button>
      </div>

      <div className="space-y-4 md:space-y-6">
        <AddPrimaryItemForm />
        <PrimaryItemsList />
      </div>
    </div>
  );
}
