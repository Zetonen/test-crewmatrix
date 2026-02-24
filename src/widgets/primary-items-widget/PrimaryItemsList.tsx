"use client";

import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui";
import {
  usePrimaryItemsStore,
  PrimaryItemRow,
  PrimaryItemCard,
} from "@/entities/primary-item";
import { RemovePrimaryItemButton } from "@/features/primary-item-remove";

export function PrimaryItemsList() {
  const items = usePrimaryItemsStore((state) => state.items);

  if (items.length === 0) {
    return null;
  }

  return (
    <>
      {/* Mobile view - Cards */}
      <div className="md:hidden max-h-[500px] overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        {items.map((item) => (
          <PrimaryItemCard
            key={item.id}
            item={item}
            actions={<RemovePrimaryItemButton itemId={item.id} />}
          />
        ))}
      </div>

      {/* Desktop view - Table */}
      <div className="hidden md:block max-h-[400px] overflow-y-auto rounded-xl border border-[#EAECF0] custom-scrollbar">
        <Table>
          <TableHeader className="sticky top-0 z-10 bg-[#F2F4F7]">
            <TableRow>
              <TableHead className="bg-[#F2F4F7]">Item</TableHead>
              <TableHead className="bg-[#F2F4F7]">Unit</TableHead>
              <TableHead className="bg-[#F2F4F7]">Labor Unit Rate</TableHead>
              <TableHead className="w-[100px] bg-[#F2F4F7]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <PrimaryItemRow
                key={item.id}
                item={item}
                actions={<RemovePrimaryItemButton itemId={item.id} />}
              />
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
