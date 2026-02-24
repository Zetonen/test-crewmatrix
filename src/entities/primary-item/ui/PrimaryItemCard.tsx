"use client";

import { Input } from "@/shared/ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui";
import type { PrimaryItem, PrimaryItemUnit } from "../model";

const UNIT_OPTIONS: PrimaryItemUnit[] = ["EACH", "SQ-M"];

interface PrimaryItemCardProps {
  item: PrimaryItem;
  actions?: React.ReactNode;
}

export function PrimaryItemCard({ item, actions }: PrimaryItemCardProps) {
  return (
    <div className="bg-white border border-[#EAECF0] rounded-lg p-4 space-y-3">
      <div className="flex justify-between items-start">
        <div className="flex-1 space-y-3">
          <div>
            <label className="text-xs font-medium text-muted-foreground mb-1 block">
              Item
            </label>
            <Input value={item.itemName} readOnly disabled className="h-9" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                Unit
              </label>
              <Select value={item.unit} disabled>
                <SelectTrigger className="h-9 w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {UNIT_OPTIONS.map((unitOption) => (
                    <SelectItem key={unitOption} value={unitOption}>
                      {unitOption}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                Labor Unit Rate
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#101828]">
                  $
                </span>
                <Input
                  type="text"
                  value={item.laborUnitRate.toFixed(2)}
                  readOnly
                  disabled
                  className="h-9 pl-7"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {actions && (
        <div className="flex justify-end pt-2 border-t border-[#EAECF0]">
          {actions}
        </div>
      )}
    </div>
  );
}
