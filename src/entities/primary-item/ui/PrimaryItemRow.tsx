"use client";

import { Input } from "@/shared/ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui";
import { TableCell, TableRow } from "@/shared/ui";
import type { PrimaryItem, PrimaryItemUnit } from "../model";

const UNIT_OPTIONS: PrimaryItemUnit[] = ["EACH", "SQ-M"];

interface PrimaryItemRowProps {
  item: PrimaryItem;
  actions?: React.ReactNode;
}

export function PrimaryItemRow({ item, actions }: PrimaryItemRowProps) {
  return (
    <TableRow>
      <TableCell>
        <Input value={item.itemName} readOnly disabled className="h-9" />
      </TableCell>
      <TableCell>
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
      </TableCell>
      <TableCell>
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
      </TableCell>
      {actions && <TableCell>{actions}</TableCell>}
    </TableRow>
  );
}
